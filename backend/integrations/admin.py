from django.contrib import admin
from .models import WhatsAppNotificationLog


@admin.register(WhatsAppNotificationLog)
class WhatsAppNotificationLogAdmin(admin.ModelAdmin):
    list_display = (
        'enquiry',
        'recipient_number_masked',
        'status',
        'attempt_count',
        'error_code',
        'sent_at',
        'created_at',
    )
    list_filter = ('status', 'created_at')
    search_fields = ('enquiry__reference_number', 'provider_message_id', 'error_code')
    readonly_fields = (
        'enquiry',
        'idempotency_key',
        'recipient_number_masked',
        'status',
        'attempt_count',
        'provider_message_id',
        'error_code',
        'error_message',
        'request_payload_sanitized',
        'response_payload_sanitized',
        'sent_at',
        'created_at',
        'updated_at',
    )
