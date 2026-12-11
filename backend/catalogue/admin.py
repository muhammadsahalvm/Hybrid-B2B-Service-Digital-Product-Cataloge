from django.contrib import admin
from .models import (
    Brand,
    Product,
    ProductCategory,
    ProductDatasheet,
    ProductFeature,
    ProductImage,
    ProductSpecification,
)


class ProductFeatureInline(admin.TabularInline):
    model = ProductFeature
    extra = 1


class ProductSpecificationInline(admin.TabularInline):
    model = ProductSpecification
    extra = 1


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 0


class ProductDatasheetInline(admin.TabularInline):
    model = ProductDatasheet
    extra = 0


@admin.register(ProductCategory)
class ProductCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'display_order', 'is_published', 'updated_at')
    list_editable = ('display_order', 'is_published')
    prepopulated_fields = {'slug': ('name',)}
    search_fields = ('name', 'description')


@admin.register(Brand)
class BrandAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'is_visible', 'display_order')
    list_editable = ('is_visible', 'display_order')
    filter_horizontal = ('categories',)
    prepopulated_fields = {'slug': ('name',)}
    search_fields = ('name',)


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'model_number', 'brand', 'category', 'status', 'is_featured', 'display_order')
    list_filter = ('status', 'category', 'brand', 'is_featured')
    list_editable = ('status', 'is_featured', 'display_order')
    search_fields = ('name', 'model_number', 'short_description')
    prepopulated_fields = {'slug': ('name',)}
    inlines = [
        ProductFeatureInline,
        ProductSpecificationInline,
        ProductImageInline,
        ProductDatasheetInline,
    ]
    actions = ['mark_approved', 'mark_published', 'mark_archived']

    @admin.action(description='Approve selected products')
    def mark_approved(self, request, queryset):
        queryset.update(status=Product.Status.APPROVED)

    @admin.action(description='Publish selected products')
    def mark_published(self, request, queryset):
        queryset.update(status=Product.Status.PUBLISHED)

    @admin.action(description='Archive selected products')
    def mark_archived(self, request, queryset):
        queryset.update(status=Product.Status.ARCHIVED)
