import logging
import re
import time
from typing import Optional
import requests
from django.conf import settings
from django.utils import timezone

from enquiries.models import Enquiry
from .models import WhatsAppNotificationLog

logger = logging.getLogger('integrations')


def mask_phone(number: str) -> str:
    """Mask phone number for safe logging (keep last 4 digits only)."""
    digits = re.sub(r'\D', '', number or '')
    if len(digits) <= 4:
        return '****'
    return f'****{digits[-4:]}'


def normalize_whatsapp_number(number: str) -> str:
    """Normalize phone number to E.164 digits without leading +."""
    return re.sub(r'\D', '', (number or '').strip())


def format_enquiry_message(enquiry: Enquiry) -> str:
    """Format a clean, readable WhatsApp notification without exposing private file links."""
    submitted_at = timezone.localtime(enquiry.created_at).strftime('%Y-%m-%d %H:%M %Z')
    attachment_note = (
        f'Yes ({enquiry.attachments.count()} file(s) — download securely in Admin Dashboard)'
        if enquiry.attachments.exists()
        else 'None'
    )

    lines = [
        'NEW WEBSITE ENQUIRY — NOVA TECHNOLOGIES',
        f'Enquiry Reference: {enquiry.reference_number}',
        '',
        'Customer Details:',
        f'Name: {enquiry.full_name}',
        f'Company: {enquiry.company_name or "Not specified"}',
        f'Email: {enquiry.business_email}',
        f'Phone: {enquiry.phone_number}',
        '',
        'Enquiry Details:',
        f'Type: {enquiry.get_enquiry_type_display()}',
        f'Category: {enquiry.product_category or "Not specified"}',
        f'Product / Model: {enquiry.product_name or "Not specified"}',
        f'Quantity: {enquiry.quantity or "Not specified"}',
        f'Project Location: {enquiry.project_location or "Not specified"}',
        f'Attachment: {attachment_note}',
        '',
        'Requirement:',
        enquiry.project_description,
    ]

    if enquiry.additional_requirements:
        lines.extend(['', 'Additional Information:', enquiry.additional_requirements])

    lines.extend(['', 'Submitted At:', submitted_at])
    return '\n'.join(lines)


def is_whatsapp_configured() -> bool:
    return bool(
        settings.WHATSAPP_ACCESS_TOKEN
        and settings.WHATSAPP_PHONE_NUMBER_ID
        and settings.WHATSAPP_RECIPIENT_NUMBER
    )


def build_payload(enquiry: Enquiry, recipient: str) -> dict:
    """Build WhatsApp Cloud API payload (approved template if configured, else text)."""
    template_name = getattr(settings, 'WHATSAPP_TEMPLATE_NAME', '').strip()
    if template_name:
        language_code = getattr(settings, 'WHATSAPP_TEMPLATE_LANGUAGE', 'en_US')
        return {
            'messaging_product': 'whatsapp',
            'recipient_type': 'individual',
            'to': recipient,
            'type': 'template',
            'template': {
                'name': template_name,
                'language': {'code': language_code},
                'components': [
                    {
                        'type': 'body',
                        'parameters': [
                            {'type': 'text', 'text': enquiry.reference_number},
                            {'type': 'text', 'text': enquiry.full_name},
                            {'type': 'text', 'text': enquiry.company_name or 'N/A'},
                            {'type': 'text', 'text': enquiry.phone_number},
                            {'type': 'text', 'text': enquiry.get_enquiry_type_display()},
                            {'type': 'text', 'text': (enquiry.project_description or '')[:900]},
                        ],
                    }
                ],
            },
        }

    return {
        'messaging_product': 'whatsapp',
        'recipient_type': 'individual',
        'to': recipient,
        'type': 'text',
        'text': {
            'preview_url': False,
            'body': format_enquiry_message(enquiry),
        },
    }


def sanitize_payload_for_log(payload: dict) -> dict:
    """Strip sensitive PII before persisting payload snapshots."""
    sanitized = {
        'messaging_product': payload.get('messaging_product'),
        'type': payload.get('type'),
        'to_masked': mask_phone(payload.get('to', '')),
    }
    if payload.get('type') == 'template':
        sanitized['template_name'] = payload.get('template', {}).get('name')
    return sanitized


def send_enquiry_whatsapp_notification(
    enquiry: Enquiry,
    *,
    force_retry: bool = False,
) -> WhatsAppNotificationLog:
    """
    Send WhatsApp notification for an enquiry via the official WhatsApp Cloud API.
    - Enforces duplicate-send protection when force_retry=False.
    - Never raises exceptions; records status & errors in WhatsAppNotificationLog.
    """
    if not force_retry:
        existing_sent = enquiry.whatsapp_logs.filter(
            status=WhatsAppNotificationLog.Status.SENT
        ).first()
        if existing_sent:
            logger.info(
                'Skipping duplicate WhatsApp notification for enquiry %s (already sent).',
                enquiry.reference_number,
            )
            return existing_sent

    recipient_raw = settings.WHATSAPP_RECIPIENT_NUMBER
    recipient = normalize_whatsapp_number(recipient_raw)
    masked_recipient = mask_phone(recipient)

    retry_count = enquiry.whatsapp_logs.count()
    idempotency_key = (
        f'enquiry-{enquiry.pk}-initial'
        if not force_retry and retry_count == 0
        else f'enquiry-{enquiry.pk}-attempt-{retry_count + 1}'
    )

    if not force_retry:
        existing_log = WhatsAppNotificationLog.objects.filter(
            idempotency_key=idempotency_key
        ).first()
        if existing_log:
            return existing_log

    log_entry = WhatsAppNotificationLog.objects.create(
        enquiry=enquiry,
        idempotency_key=idempotency_key,
        recipient_number_masked=masked_recipient,
        status=WhatsAppNotificationLog.Status.PENDING,
    )

    if not is_whatsapp_configured():
        log_entry.status = WhatsAppNotificationLog.Status.NOT_CONFIGURED
        log_entry.error_code = 'MISSING_CREDENTIALS'
        log_entry.error_message = (
            'WhatsApp Cloud API credentials (WHATSAPP_ACCESS_TOKEN, '
            'WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_RECIPIENT_NUMBER) are not configured.'
        )
        log_entry.save(update_fields=['status', 'error_code', 'error_message', 'updated_at'])
        logger.warning(
            'WhatsApp notification marked not_configured for enquiry %s.',
            enquiry.reference_number,
        )
        return log_entry

    api_version = settings.WHATSAPP_API_VERSION
    phone_number_id = settings.WHATSAPP_PHONE_NUMBER_ID
    url = f'https://graph.facebook.com/{api_version}/{phone_number_id}/messages'

    payload = build_payload(enquiry, recipient)
    log_entry.request_payload_sanitized = sanitize_payload_for_log(payload)

    headers = {
        'Authorization': f'Bearer {settings.WHATSAPP_ACCESS_TOKEN}',
        'Content-Type': 'application/json',
    }

    max_retries = max(0, int(getattr(settings, 'WHATSAPP_MAX_RETRIES', 2)))
    timeout = max(2, int(getattr(settings, 'WHATSAPP_REQUEST_TIMEOUT', 10)))

    last_error_code = ''
    last_error_message = ''
    last_response_sanitized: dict = {}

    for attempt in range(1, max_retries + 2):
        log_entry.attempt_count = attempt
        try:
            response = requests.post(url, json=payload, headers=headers, timeout=timeout)
            try:
                resp_json = response.json()
            except ValueError:
                resp_json = {'raw_status': response.status_code}

            if 200 <= response.status_code < 300:
                messages = resp_json.get('messages') or []
                message_id = messages[0].get('id', '') if messages else ''
                log_entry.status = WhatsAppNotificationLog.Status.SENT
                log_entry.provider_message_id = message_id
                log_entry.error_code = ''
                log_entry.error_message = ''
                log_entry.response_payload_sanitized = {
                    'status_code': response.status_code,
                    'message_id': message_id,
                }
                log_entry.sent_at = timezone.now()
                log_entry.save()
                logger.info(
                    'WhatsApp notification sent for enquiry %s (recipient %s, attempt %d).',
                    enquiry.reference_number,
                    masked_recipient,
                    attempt,
                )
                return log_entry

            error_obj = resp_json.get('error', {}) if isinstance(resp_json, dict) else {}
            last_error_code = str(error_obj.get('code') or response.status_code)
            last_error_message = str(
                error_obj.get('message') or f'HTTP {response.status_code} from WhatsApp Cloud API'
            )
            last_response_sanitized = {
                'status_code': response.status_code,
                'error_code': last_error_code,
                'error_type': error_obj.get('type', ''),
            }

            # Retry only on transient 5xx or 429 rate-limit errors
            if response.status_code not in {429, 500, 502, 503, 504}:
                break

        except requests.Timeout:
            last_error_code = 'TIMEOUT'
            last_error_message = f'WhatsApp Cloud API request timed out after {timeout}s.'
        except requests.RequestException as exc:
            last_error_code = 'NETWORK_ERROR'
            last_error_message = f'Network error contacting WhatsApp Cloud API: {type(exc).__name__}'
        except Exception as exc:  # pragma: no cover - defensive guard
            last_error_code = 'UNEXPECTED_ERROR'
            last_error_message = f'Unexpected error: {type(exc).__name__}'
            break

        if attempt <= max_retries:
            time.sleep(min(2 * attempt, 4))

    log_entry.status = WhatsAppNotificationLog.Status.FAILED
    log_entry.error_code = last_error_code
    log_entry.error_message = last_error_message
    log_entry.response_payload_sanitized = last_response_sanitized
    log_entry.save()
    logger.error(
        'WhatsApp notification failed for enquiry %s (code=%s, attempts=%d).',
        enquiry.reference_number,
        last_error_code,
        log_entry.attempt_count,
    )
    return log_entry
