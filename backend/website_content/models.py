from django.db import models


class WebsiteSettings(models.Model):
    """Singleton-style corporate website configuration editable from admin."""

    company_name = models.CharField(max_length=180, default='Nova Technologies & Trading')
    tagline = models.CharField(
        max_length=255,
        default='Electronics & ELV Solutions for Connected Spaces',
    )
    hero_headline = models.CharField(
        max_length=255,
        default='Electronics & ELV Solutions for Connected Spaces',
    )
    hero_subheadline = models.TextField(
        default='Explore electronics and low-voltage products across surveillance, networking, access control, intercom, public address, and structured cabling systems.',
    )
    hero_primary_cta_label = models.CharField(max_length=80, default='Explore Products')
    hero_secondary_cta_label = models.CharField(max_length=80, default='Contact Our Team')
    hero_image_url = models.CharField(max_length=500, default='/images/hero-infrastructure.jpg')

    # Contact details (editable placeholders until confirmed)
    contact_email = models.EmailField(default='info@example.com')
    contact_phone = models.CharField(max_length=60, default='+91 00000 00000')
    contact_address = models.CharField(
        max_length=300,
        default='[Company Office Address — To Be Updated]',
    )
    business_hours = models.CharField(max_length=200, default='[To Be Confirmed]')
    contact_is_placeholder = models.BooleanField(default=True)

    # Footer & Social links
    footer_description = models.TextField(
        default='Nova Technologies & Trading supplies electronics and extra-low-voltage (ELV) products and solutions across surveillance, networking, access control, intercom, public address, and structured cabling systems.',
    )
    linkedin_url = models.URLField(blank=True)
    facebook_url = models.URLField(blank=True)
    instagram_url = models.URLField(blank=True)

    # Optional manual WhatsApp fallback (never replaces backend Cloud API)
    whatsapp_fallback_number = models.CharField(
        max_length=40,
        blank=True,
        help_text='Optional public WhatsApp click-to-chat fallback number (E.164 without +). Leave blank to hide.',
    )

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'Website Settings'
        verbose_name_plural = 'Website Settings'

    @classmethod
    def get_solo(cls):
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj

    def __str__(self):
        return self.company_name


class PageContent(models.Model):
    """Editable content sections (e.g. About page draft statements)."""

    page_key = models.CharField(max_length=80, db_index=True)
    section_key = models.CharField(max_length=80, db_index=True)
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=300, blank=True)
    body = models.TextField()
    is_draft = models.BooleanField(
        default=True,
        help_text='Indicates draft/placeholder content awaiting corporate approval.',
    )
    display_order = models.PositiveIntegerField(default=0)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['page_key', 'display_order', 'id']
        constraints = [
            models.UniqueConstraint(
                fields=['page_key', 'section_key'],
                name='unique_page_section_key',
            )
        ]

    def __str__(self):
        return f'{self.page_key}.{self.section_key}'
