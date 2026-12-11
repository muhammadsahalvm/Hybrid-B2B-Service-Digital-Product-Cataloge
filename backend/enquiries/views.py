import csv
import os
from django.http import FileResponse, HttpResponse
from django.shortcuts import get_object_or_404
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from accounts.permissions import IsStaffUser
from integrations.whatsapp import send_enquiry_whatsapp_notification
from .models import Enquiry, EnquiryAttachment, EnquiryNote
from .serializers import (
    EnquiryAdminSerializer,
    EnquiryNoteSerializer,
    PublicEnquiryCreateSerializer,
    WhatsAppLogSummarySerializer,
)


def get_client_ip(request) -> str | None:
    x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
    if x_forwarded_for:
        return x_forwarded_for.split(',')[0].strip()
    return request.META.get('REMOTE_ADDR')


class PublicEnquirySubmitView(APIView):
    """Public endpoint to submit an enquiry, store it in DB, and trigger WhatsApp notification."""

    permission_classes = [AllowAny]
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'enquiry_submit'

    def post(self, request):
        serializer = PublicEnquiryCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = dict(serializer.validated_data)
        data.pop('website_hp', None)
        attachment_file = data.pop('attachment', None)

        enquiry = Enquiry.objects.create(
            **data,
            ip_address=get_client_ip(request),
            user_agent=(request.META.get('HTTP_USER_AGENT') or '')[:300],
        )

        if attachment_file is not None:
            EnquiryAttachment.objects.create(
                enquiry=enquiry,
                file=attachment_file,
                original_filename=os.path.basename(attachment_file.name)[:255],
                file_size=attachment_file.size,
                content_type=getattr(attachment_file, 'content_type', '')[:120],
            )

        # Trigger WhatsApp Cloud API notification (never loses enquiry on failure)
        wa_log = send_enquiry_whatsapp_notification(enquiry, force_retry=False)

        return Response(
            {
                'reference_number': enquiry.reference_number,
                'status': enquiry.status,
                'whatsapp_notification_status': wa_log.status,
                'message': 'Your enquiry has been received and recorded successfully.',
            },
            status=status.HTTP_201_CREATED,
        )


class AdminEnquiryViewSet(viewsets.ModelViewSet):
    permission_classes = [IsStaffUser]
    serializer_class = EnquiryAdminSerializer
    queryset = (
        Enquiry.objects.prefetch_related('attachments', 'notes__author', 'whatsapp_logs')
        .all()
        .order_by('-created_at')
    )
    filterset_fields = ['status', 'enquiry_type']
    search_fields = [
        'reference_number',
        'full_name',
        'company_name',
        'business_email',
        'phone_number',
        'product_name',
        'product_category',
    ]

    @action(detail=True, methods=['post'], url_path='add-note')
    def add_note(self, request, pk=None):
        enquiry = self.get_object()
        note_text = (request.data.get('note') or '').strip()
        if not note_text:
            return Response(
                {'detail': 'Note content cannot be empty.'},
                status=status.HTTP_400_BAD_REQUEST,
            )
        note = EnquiryNote.objects.create(
            enquiry=enquiry,
            author=request.user,
            note=note_text,
        )
        return Response(EnquiryNoteSerializer(note).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=['post'], url_path='retry-whatsapp')
    def retry_whatsapp(self, request, pk=None):
        enquiry = self.get_object()
        if enquiry.whatsapp_logs.filter(status='sent').exists():
            return Response(
                {'detail': 'WhatsApp notification has already been sent for this enquiry.'},
                status=status.HTTP_400_BAD_REQUEST,
            )
        wa_log = send_enquiry_whatsapp_notification(enquiry, force_retry=True)
        return Response(WhatsAppLogSummarySerializer(wa_log).data)

    @action(detail=True, methods=['get'], url_path='attachments/(?P<attachment_id>[^/.]+)/download')
    def download_attachment(self, request, pk=None, attachment_id=None):
        enquiry = self.get_object()
        attachment = get_object_or_404(EnquiryAttachment, pk=attachment_id, enquiry=enquiry)
        return FileResponse(
            attachment.file.open('rb'),
            as_attachment=True,
            filename=attachment.original_filename,
        )

    @action(detail=False, methods=['get'], url_path='export-csv')
    def export_csv(self, request):
        queryset = self.filter_queryset(self.get_queryset())
        response = HttpResponse(content_type='text/csv')
        response['Content-Disposition'] = 'attachment; filename="nova_enquiries.csv"'
        writer = csv.writer(response)
        writer.writerow([
            'Reference',
            'Full Name',
            'Company',
            'Email',
            'Phone',
            'Enquiry Type',
            'Category',
            'Product / Model',
            'Quantity',
            'Location',
            'Status',
            'WhatsApp Status',
            'Created At',
        ])
        for enq in queryset:
            latest_wa = enq.whatsapp_logs.first()
            writer.writerow([
                enq.reference_number,
                enq.full_name,
                enq.company_name,
                enq.business_email,
                enq.phone_number,
                enq.get_enquiry_type_display(),
                enq.product_category,
                enq.product_name,
                enq.quantity,
                enq.project_location,
                enq.get_status_display(),
                latest_wa.status if latest_wa else 'pending',
                enq.created_at.isoformat(),
            ])
        return response
