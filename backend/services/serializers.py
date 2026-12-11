from rest_framework import serializers
from .models import Service


class ServicePublicSerializer(serializers.ModelSerializer):
    image_resolved = serializers.SerializerMethodField()

    class Meta:
        model = Service
        fields = [
            'id',
            'title',
            'slug',
            'short_description',
            'detailed_description',
            'typical_applications',
            'requirements_addressed',
            'image_resolved',
            'display_order',
        ]

    def get_image_resolved(self, obj: Service) -> str:
        if obj.image:
            request = self.context.get('request')
            return request.build_absolute_uri(obj.image.url) if request else obj.image.url
        return obj.image_url or ''


class ServiceAdminSerializer(serializers.ModelSerializer):
    image_resolved = serializers.SerializerMethodField()

    class Meta:
        model = Service
        fields = [
            'id',
            'title',
            'slug',
            'short_description',
            'detailed_description',
            'typical_applications',
            'requirements_addressed',
            'image',
            'image_url',
            'image_resolved',
            'status',
            'display_order',
            'created_at',
            'updated_at',
        ]

    def get_image_resolved(self, obj: Service) -> str:
        if obj.image:
            request = self.context.get('request')
            return request.build_absolute_uri(obj.image.url) if request else obj.image.url
        return obj.image_url or ''
