from django.contrib import admin
from django.utils.html import format_html
from integrations.models import WhatsAppNotificationLog
from integrations.whatsapp import send_enquiry_whatsapp_notification
from .models import Enquiry, EnquiryAttachment, EnquiryNote


class EnquiryAttachmentInline(admin.TabularInline):
    model = EnquiryAttachment
    extra = 0
    readonly_fields = ('original_filename', 'file_size', 'content_type', 'uploaded_at')


class EnquiryNoteInline(admin.TabularInline):
    model = EnquiryNote
    extra = 1
    readonly_fields = ('created_at',)


class WhatsAppLogInline(admin.TabularInline):
    model = WhatsAppNotificationLog
    extra = 0
    readonly_fields = (
        'idempotency_key',
        'recipient_number_masked',
        'status',
        'attempt_count',
        'provider_message_id',
        'error_code',
        'error_message',
        'sent_at',
        'created_at',
    )


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = (
        'reference_number',
        'full_name',
        'company_name',
        'enquiry_type',
        'status',
        'whatsapp_status',
        'created_at',
    )
    list_filter = ('status', 'enquiry_type', 'created_at')
    list_editable = ('status',)
    search_fields = (
        'reference_number',
        'full_name',
        'company_name',
        'business_email',
        'phone_number',
        'product_name',
    )
    readonly_fields = ('reference_number', 'ip_address', 'user_agent', 'created_at', 'updated_at')
    inlines = [EnquiryAttachmentInline, EnquiryNoteInline, WhatsAppLogInline]
    actions = ['retry_failed_whatsapp']

    @admin.display(description='WhatsApp')
    def whatsapp_status(self, obj):
        latest = obj.whatsapp_logs.first()
        if not latest:
            return 'pending'
        colors = {
            'sent': '#1E9E6A',
            'failed': '#D64545',
            'not_configured': '#687586',
            'pending': '#269BD6',
        }
        color = colors.get(latest.status, '#687586')
        return format_html(
            '<span style="color:{};font-weight:600;">{}</span>',
            color,
            latest.get_status_display(),
        )

    @admin.action(description='Retry failed/unconfigured WhatsApp notification')
    def retry_failed_whatsapp(self, request, queryset):
        for enquiry in queryset:
            if not enquiry.whatsapp_logs.filter(status='sent').exists():
                send_enquiry_whatsapp_notification(enquiry, force_retry=True)
