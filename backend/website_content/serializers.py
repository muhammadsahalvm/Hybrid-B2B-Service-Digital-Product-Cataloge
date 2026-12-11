from rest_framework import serializers
from .models import PageContent, WebsiteSettings


class WebsiteSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = WebsiteSettings
        fields = [
            'id',
            'company_name',
            'tagline',
            'hero_headline',
            'hero_subheadline',
            'hero_primary_cta_label',
            'hero_secondary_cta_label',
            'hero_image_url',
            'contact_email',
            'contact_phone',
            'contact_address',
            'business_hours',
            'contact_is_placeholder',
            'footer_description',
            'linkedin_url',
            'facebook_url',
            'instagram_url',
            'whatsapp_fallback_number',
            'updated_at',
        ]


class PageContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = PageContent
        fields = [
            'id',
            'page_key',
            'section_key',
            'title',
            'subtitle',
            'body',
            'is_draft',
            'display_order',
            'updated_at',
        ]
