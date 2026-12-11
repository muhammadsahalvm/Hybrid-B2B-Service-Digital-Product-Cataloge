from django.contrib import admin
from .models import Service


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ('title', 'slug', 'status', 'display_order', 'updated_at')
    list_filter = ('status',)
    list_editable = ('status', 'display_order')
    prepopulated_fields = {'slug': ('title',)}
    search_fields = ('title', 'short_description')
