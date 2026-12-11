import os
import re
from django.conf import settings
from django.utils.html import strip_tags
from rest_framework import serializers

from integrations.models import WhatsAppNotificationLog
from .models import Enquiry, EnquiryAttachment, EnquiryNote


class WhatsAppLogSummarySerializer(serializers.ModelSerializer):
    class Meta:
        model = WhatsAppNotificationLog
        fields = [
            'id',
            'recipient_number_masked',
            'status',
            'attempt_count',
            'provider_message_id',
            'error_code',
            'error_message',
            'sent_at',
            'created_at',
        ]


class EnquiryAttachmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = EnquiryAttachment
        fields = ['id', 'original_filename', 'file_size', 'content_type', 'uploaded_at']


class EnquiryNoteSerializer(serializers.ModelSerializer):
    author_username = serializers.CharField(source='author.username', read_only=True)

    class Meta:
        model = EnquiryNote
        fields = ['id', 'author_username', 'note', 'created_at']


class PublicEnquiryCreateSerializer(serializers.ModelSerializer):
    # Honeypot spam trap field (must remain empty)
    website_hp = serializers.CharField(required=False, allow_blank=True, write_only=True)
    attachment = serializers.FileField(required=False, write_only=True)

    class Meta:
        model = Enquiry
        fields = [
            'full_name',
            'company_name',
            'business_email',
            'phone_number',
            'enquiry_type',
            'product_category',
            'product_name',
            'quantity',
            'project_location',
            'project_description',
            'additional_requirements',
            'consent_to_contact',
            'website_hp',
            'attachment',
        ]

    def validate_website_hp(self, value: str) -> str:
        if value and value.strip():
            raise serializers.ValidationError('Automated submission detected.')
        return ''

    def validate_full_name(self, value: str) -> str:
        cleaned = strip_tags(value).strip()
        if len(cleaned) < 2:
            raise serializers.ValidationError('Please enter your full name.')
        return cleaned

    def validate_phone_number(self, value: str) -> str:
        cleaned = strip_tags(value).strip()
        digits = re.sub(r'\D', '', cleaned)
        if len(digits) < 7 or len(digits) > 20:
            raise serializers.ValidationError('Please enter a valid phone number.')
        return cleaned

    def validate_project_description(self, value: str) -> str:
        cleaned = strip_tags(value).strip()
        if len(cleaned) < 10:
            raise serializers.ValidationError(
                'Please provide a brief project or product requirement description (at least 10 characters).'
            )
        return cleaned

    def validate_consent_to_contact(self, value: bool) -> bool:
        if not value:
            raise serializers.ValidationError(
                'You must consent to be contacted by Nova Technologies & Trading.'
            )
        return value

    def validate_attachment(self, file):
        if file is None:
            return None
        max_size = getattr(settings, 'MAX_ENQUIRY_ATTACHMENT_SIZE', 10 * 1024 * 1024)
        if file.size <= 0:
            raise serializers.ValidationError('Uploaded file is empty.')
        if file.size > max_size:
            raise serializers.ValidationError(
                f'Attachment exceeds the maximum allowed size of {max_size // (1024 * 1024)} MB.'
            )
        ext = os.path.splitext(file.name)[1].lower()
        allowed = getattr(settings, 'ALLOWED_ENQUIRY_ATTACHMENT_EXTENSIONS', {'.pdf', '.png', '.jpg', '.jpeg'})
        if ext not in allowed:
            raise serializers.ValidationError(
                f'Unsupported file type "{ext}". Allowed types: {", ".join(sorted(allowed))}'
            )
        return file

    def validate(self, attrs):
        for field in [
            'company_name',
            'product_category',
            'product_name',
            'quantity',
            'project_location',
            'additional_requirements',
        ]:
            if field in attrs and isinstance(attrs[field], str):
                attrs[field] = strip_tags(attrs[field]).strip()
        if 'business_email' in attrs:
            attrs['business_email'] = attrs['business_email'].strip().lower()
        return attrs


class EnquiryAdminSerializer(serializers.ModelSerializer):
    enquiry_type_display = serializers.CharField(source='get_enquiry_type_display', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    attachments = EnquiryAttachmentSerializer(many=True, read_only=True)
    notes = EnquiryNoteSerializer(many=True, read_only=True)
    whatsapp_logs = WhatsAppLogSummarySerializer(many=True, read_only=True)
    latest_whatsapp_status = serializers.SerializerMethodField()

    class Meta:
        model = Enquiry
        fields = [
            'id',
            'reference_number',
            'full_name',
            'company_name',
            'business_email',
            'phone_number',
            'enquiry_type',
            'enquiry_type_display',
            'product_category',
            'product_name',
            'quantity',
            'project_location',
            'project_description',
            'additional_requirements',
            'consent_to_contact',
            'status',
            'status_display',
            'attachments',
            'notes',
            'whatsapp_logs',
            'latest_whatsapp_status',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'reference_number', 'created_at', 'updated_at']

    def get_latest_whatsapp_status(self, obj: Enquiry) -> str:
        latest = obj.whatsapp_logs.first()
        return latest.status if latest else 'pending'
