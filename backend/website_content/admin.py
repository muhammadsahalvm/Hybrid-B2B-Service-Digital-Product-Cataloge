from django.contrib import admin
from .models import PageContent, WebsiteSettings


@admin.register(WebsiteSettings)
class WebsiteSettingsAdmin(admin.ModelAdmin):
    list_display = ('company_name', 'contact_email', 'contact_phone', 'contact_is_placeholder', 'updated_at')

    def has_add_permission(self, request):
        return not WebsiteSettings.objects.exists()


@admin.register(PageContent)
class PageContentAdmin(admin.ModelAdmin):
    list_display = ('page_key', 'section_key', 'title', 'is_draft', 'display_order', 'updated_at')
    list_filter = ('page_key', 'is_draft')
    list_editable = ('is_draft', 'display_order')
    search_fields = ('title', 'body')
