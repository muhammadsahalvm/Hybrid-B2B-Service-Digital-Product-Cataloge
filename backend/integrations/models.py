from django.db import models


class WhatsAppNotificationLog(models.Model):
    """Tracks every WhatsApp Cloud API delivery attempt for an enquiry."""

    class Status(models.TextChoices):
        PENDING = 'pending', 'Pending'
        NOT_CONFIGURED = 'not_configured', 'Not Configured'
        SENT = 'sent', 'Sent'
        FAILED = 'failed', 'Failed'

    enquiry = models.ForeignKey(
        'enquiries.Enquiry',
        on_delete=models.CASCADE,
        related_name='whatsapp_logs',
    )
    idempotency_key = models.CharField(max_length=120, unique=True, db_index=True)
    recipient_number_masked = models.CharField(max_length=40, blank=True)
    status = models.CharField(
        max_length=24,
        choices=Status.choices,
        default=Status.PENDING,
        db_index=True,
    )
    attempt_count = models.PositiveIntegerField(default=0)
    provider_message_id = models.CharField(max_length=150, blank=True)
    error_code = models.CharField(max_length=80, blank=True)
    error_message = models.TextField(blank=True)
    request_payload_sanitized = models.JSONField(default=dict, blank=True)
    response_payload_sanitized = models.JSONField(default=dict, blank=True)
    sent_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'WhatsApp Notification Log'
        verbose_name_plural = 'WhatsApp Notification Logs'

    def __str__(self):
        return f'{self.enquiry.reference_number} [{self.status}]'
