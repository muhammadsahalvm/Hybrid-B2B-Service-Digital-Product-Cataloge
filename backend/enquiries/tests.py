from unittest.mock import MagicMock, patch
from django.contrib.auth import get_user_model
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase, override_settings
from rest_framework.test import APIClient

from enquiries.models import Enquiry
from integrations.models import WhatsAppNotificationLog
from integrations.whatsapp import send_enquiry_whatsapp_notification

User = get_user_model()


class EnquiryAndWhatsAppTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.admin = User.objects.create_superuser(
            username='nova_admin',
            email='admin@example.com',
            password='StrongPassword!234',
        )

    def _valid_payload(self, **overrides):
        data = {
            'full_name': 'Aarav Sharma',
            'company_name': 'Apex Infra Solutions',
            'business_email': 'aarav@apexinfra.example',
            'phone_number': '+91 98765 43210',
            'enquiry_type': 'bulk_supply',
            'product_category': 'CCTV Systems',
            'product_name': 'DS-2CD2143G2-I',
            'quantity': '20 units',
            'project_location': 'Bengaluru',
            'project_description': 'Need quotation for 20 IP dome cameras for a commercial warehouse.',
            'additional_requirements': 'Include datasheet if available.',
            'consent_to_contact': 'true',
            'website_hp': '',
        }
        data.update(overrides)
        return data

    def test_enquiry_saved_when_whatsapp_not_configured(self):
        res = self.client.post('/api/enquiries/submit/', self._valid_payload(), format='multipart')
        self.assertEqual(res.status_code, 201)
        self.assertEqual(Enquiry.objects.count(), 1)
        enq = Enquiry.objects.first()
        self.assertTrue(enq.reference_number.startswith('NV-'))
        log = enq.whatsapp_logs.first()
        self.assertEqual(log.status, WhatsAppNotificationLog.Status.NOT_CONFIGURED)

    @override_settings(
        WHATSAPP_ACCESS_TOKEN='test-token',
        WHATSAPP_PHONE_NUMBER_ID='123456789',
        WHATSAPP_RECIPIENT_NUMBER='919876543210',
        WHATSAPP_MAX_RETRIES=0,
    )
    @patch('integrations.whatsapp.requests.post')
    def test_whatsapp_cloud_api_success_and_duplicate_protection(self, mock_post):
        mock_resp = MagicMock()
        mock_resp.status_code = 200
        mock_resp.json.return_value = {'messages': [{'id': 'wamid.test123'}]}
        mock_post.return_value = mock_resp

        res = self.client.post('/api/enquiries/submit/', self._valid_payload(), format='multipart')
        self.assertEqual(res.status_code, 201)
        self.assertEqual(res.data['whatsapp_notification_status'], 'sent')
        enq = Enquiry.objects.first()
        self.assertEqual(mock_post.call_count, 1)

        # Duplicate send without force_retry should be skipped
        log2 = send_enquiry_whatsapp_notification(enq, force_retry=False)
        self.assertEqual(log2.status, WhatsAppNotificationLog.Status.SENT)
        self.assertEqual(mock_post.call_count, 1)

    @override_settings(
        WHATSAPP_ACCESS_TOKEN='test-token',
        WHATSAPP_PHONE_NUMBER_ID='123456789',
        WHATSAPP_RECIPIENT_NUMBER='919876543210',
        WHATSAPP_MAX_RETRIES=0,
    )
    @patch('integrations.whatsapp.requests.post')
    def test_whatsapp_failure_does_not_lose_enquiry_and_retry_works(self, mock_post):
        fail_resp = MagicMock()
        fail_resp.status_code = 500
        fail_resp.json.return_value = {'error': {'code': 500, 'message': 'Server error'}}
        mock_post.return_value = fail_resp

        res = self.client.post('/api/enquiries/submit/', self._valid_payload(), format='multipart')
        self.assertEqual(res.status_code, 201)
        self.assertEqual(res.data['whatsapp_notification_status'], 'failed')
        self.assertEqual(Enquiry.objects.count(), 1)

        enq = Enquiry.objects.first()
        # Now mock success on admin retry
        ok_resp = MagicMock()
        ok_resp.status_code = 200
        ok_resp.json.return_value = {'messages': [{'id': 'wamid.retry999'}]}
        mock_post.return_value = ok_resp

        self.client.force_authenticate(user=self.admin)
        retry_res = self.client.post(f'/api/admin/enquiries/{enq.id}/retry-whatsapp/')
        self.assertEqual(retry_res.status_code, 200)
        self.assertEqual(retry_res.data['status'], 'sent')

    def test_honeypot_and_consent_and_file_upload_restrictions(self):
        # Honeypot filled
        res_hp = self.client.post(
            '/api/enquiries/submit/',
            self._valid_payload(website_hp='http://spam.example'),
            format='multipart',
        )
        self.assertEqual(res_hp.status_code, 400)

        # Missing consent
        res_consent = self.client.post(
            '/api/enquiries/submit/',
            self._valid_payload(consent_to_contact='false'),
            format='multipart',
        )
        self.assertEqual(res_consent.status_code, 400)

        # Disallowed file extension (.exe)
        bad_file = SimpleUploadedFile('malware.exe', b'MZ...', content_type='application/octet-stream')
        res_file = self.client.post(
            '/api/enquiries/submit/',
            self._valid_payload(attachment=bad_file),
            format='multipart',
        )
        self.assertEqual(res_file.status_code, 400)
        self.assertEqual(Enquiry.objects.count(), 0)

    def test_admin_endpoints_require_authentication(self):
        res = self.client.get('/api/admin/enquiries/')
        self.assertIn(res.status_code, [401, 403])
