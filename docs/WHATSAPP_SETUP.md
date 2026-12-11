# WhatsApp Business Platform Cloud API Setup Guide

Nova Technologies & Trading uses the **official Meta WhatsApp Business Platform Cloud API** on the Django backend (`backend/integrations/whatsapp.py`) to deliver enquiry notifications automatically.

## Required Environment Variables

Set these in `.env` (never commit `.env` to Git or expose them in frontend code):

```env
WHATSAPP_ACCESS_TOKEN=your_permanent_system_user_token
WHATSAPP_PHONE_NUMBER_ID=your_whatsapp_phone_number_id
WHATSAPP_BUSINESS_ACCOUNT_ID=your_waba_id
WHATSAPP_API_VERSION=v21.0
WHATSAPP_RECIPIENT_NUMBER=91XXXXXXXXXX
WHATSAPP_TEMPLATE_NAME=
WHATSAPP_TEMPLATE_LANGUAGE=en_US
WHATSAPP_REQUEST_TIMEOUT=10
WHATSAPP_MAX_RETRIES=2
```

## Meta Business Setup Steps

1. **Create a Meta App**: Go to [Meta for Developers](https://developers.facebook.com/) → Create App → Business → Add the **WhatsApp** product.
2. **Phone Number & WABA**: In WhatsApp → API Setup, note your **Phone Number ID** (`WHATSAPP_PHONE_NUMBER_ID`) and **WhatsApp Business Account ID** (`WHATSAPP_BUSINESS_ACCOUNT_ID`).
3. **Permanent System User Token**: In Meta Business Manager → Business Settings → System Users → Create an Admin System User → Generate a permanent token with `whatsapp_business_messaging` and `whatsapp_business_management` permissions (`WHATSAPP_ACCESS_TOKEN`).
4. **Recipient Number**: Set `WHATSAPP_RECIPIENT_NUMBER` to the Nova destination WhatsApp number in E.164 digits without `+` (e.g., `919876543210`).
5. **Approved Message Template (Recommended for Production)**:
   - Because business-initiated messages outside the 24-hour customer service window require an approved template, create a Utility template in WhatsApp Manager with 6 body parameters (`{{1}}` Reference, `{{2}}` Name, `{{3}}` Company, `{{4}}` Phone, `{{5}}` Enquiry Type, `{{6}}` Requirement).
   - Set `WHATSAPP_TEMPLATE_NAME` to your approved template name. When `WHATSAPP_TEMPLATE_NAME` is empty, the backend sends a structured plain-text message (valid within an open 24-hour session).

## Failure & Retry Behavior

- Enquiries are **always** saved to the database first.
- If credentials are missing, `WhatsAppNotificationLog` records `not_configured`.
- If Meta returns an error or times out, `WhatsAppNotificationLog` records `failed` with the error code/message, and admins can safely retry from `/admin-portal` or Django Admin.
- Duplicate sends for an already-`sent` enquiry are blocked automatically.
