from rest_framework import serializers
from .models import (
    Brand,
    Product,
    ProductCategory,
    ProductDatasheet,
    ProductFeature,
    ProductImage,
    ProductSpecification,
)


class ProductCategoryPublicSerializer(serializers.ModelSerializer):
    image_resolved = serializers.SerializerMethodField()
    published_product_count = serializers.SerializerMethodField()

    class Meta:
        model = ProductCategory
        fields = [
            'id',
            'name',
            'slug',
            'short_name',
            'description',
            'image_resolved',
            'display_order',
            'published_product_count',
        ]

    def get_image_resolved(self, obj: ProductCategory) -> str:
        if obj.image:
            request = self.context.get('request')
            return request.build_absolute_uri(obj.image.url) if request else obj.image.url
        return obj.image_url or ''

    def get_published_product_count(self, obj: ProductCategory) -> int:
        return obj.products.filter(
            status__in=[Product.Status.APPROVED, Product.Status.PUBLISHED]
        ).count()


class ProductCategoryAdminSerializer(serializers.ModelSerializer):
    image_resolved = serializers.SerializerMethodField()
    total_product_count = serializers.SerializerMethodField()

    class Meta:
        model = ProductCategory
        fields = [
            'id',
            'name',
            'slug',
            'short_name',
            'description',
            'image',
            'image_url',
            'image_resolved',
            'display_order',
            'is_published',
            'total_product_count',
            'created_at',
            'updated_at',
        ]

    def get_image_resolved(self, obj: ProductCategory) -> str:
        if obj.image:
            request = self.context.get('request')
            return request.build_absolute_uri(obj.image.url) if request else obj.image.url
        return obj.image_url or ''

    def get_total_product_count(self, obj: ProductCategory) -> int:
        return obj.products.count()


class BrandPublicSerializer(serializers.ModelSerializer):
    logo_resolved = serializers.SerializerMethodField()
    category_slugs = serializers.SlugRelatedField(
        source='categories',
        many=True,
        read_only=True,
        slug_field='slug',
    )

    class Meta:
        model = Brand
        fields = [
            'id',
            'name',
            'slug',
            'description',
            'logo_resolved',
            'website_url',
            'category_slugs',
            'display_order',
        ]

    def get_logo_resolved(self, obj: Brand) -> str:
        if obj.logo:
            request = self.context.get('request')
            return request.build_absolute_uri(obj.logo.url) if request else obj.logo.url
        return obj.logo_url or ''


class BrandAdminSerializer(serializers.ModelSerializer):
    logo_resolved = serializers.SerializerMethodField()
    category_ids = serializers.PrimaryKeyRelatedField(
        source='categories',
        many=True,
        queryset=ProductCategory.objects.all(),
        required=False,
    )

    class Meta:
        model = Brand
        fields = [
            'id',
            'name',
            'slug',
            'description',
            'logo',
            'logo_url',
            'logo_resolved',
            'website_url',
            'category_ids',
            'is_visible',
            'display_order',
            'created_at',
            'updated_at',
        ]

    def get_logo_resolved(self, obj: Brand) -> str:
        if obj.logo:
            request = self.context.get('request')
            return request.build_absolute_uri(obj.logo.url) if request else obj.logo.url
        return obj.logo_url or ''


class ProductFeatureSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductFeature
        fields = ['id', 'text', 'display_order']


class ProductSpecificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductSpecification
        fields = ['id', 'label', 'value', 'display_order']


class ProductImageSerializer(serializers.ModelSerializer):
    image_resolved = serializers.SerializerMethodField()

    class Meta:
        model = ProductImage
        fields = ['id', 'image', 'image_url', 'image_resolved', 'alt_text', 'display_order']

    def get_image_resolved(self, obj: ProductImage) -> str:
        if obj.image:
            request = self.context.get('request')
            return request.build_absolute_uri(obj.image.url) if request else obj.image.url
        return obj.image_url or ''


class ProductDatasheetSerializer(serializers.ModelSerializer):
    url_resolved = serializers.SerializerMethodField()

    class Meta:
        model = ProductDatasheet
        fields = ['id', 'title', 'file', 'external_url', 'url_resolved', 'created_at']

    def get_url_resolved(self, obj: ProductDatasheet) -> str:
        if obj.file:
            request = self.context.get('request')
            return request.build_absolute_uri(obj.file.url) if request else obj.file.url
        return obj.external_url or ''


class ProductPublicListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_slug = serializers.CharField(source='category.slug', read_only=True)
    brand_name = serializers.CharField(source='brand.name', read_only=True)
    brand_slug = serializers.CharField(source='brand.slug', read_only=True)
    primary_image_resolved = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            'id',
            'name',
            'slug',
            'model_number',
            'category_name',
            'category_slug',
            'brand_name',
            'brand_slug',
            'short_description',
            'primary_image_resolved',
            'is_featured',
            'display_order',
        ]

    def get_primary_image_resolved(self, obj: Product) -> str:
        if obj.primary_image:
            request = self.context.get('request')
            return request.build_absolute_uri(obj.primary_image.url) if request else obj.primary_image.url
        return obj.primary_image_url or obj.category.image_url or ''


class ProductPublicDetailSerializer(ProductPublicListSerializer):
    features = ProductFeatureSerializer(many=True, read_only=True)
    specifications = ProductSpecificationSerializer(many=True, read_only=True)
    gallery_images = ProductImageSerializer(many=True, read_only=True)
    datasheets = ProductDatasheetSerializer(many=True, read_only=True)
    related_products = serializers.SerializerMethodField()

    class Meta(ProductPublicListSerializer.Meta):
        fields = ProductPublicListSerializer.Meta.fields + [
            'detailed_description',
            'typical_applications',
            'features',
            'specifications',
            'gallery_images',
            'datasheets',
            'related_products',
        ]

    def get_related_products(self, obj: Product):
        related = (
            Product.objects.filter(
                category=obj.category,
                status__in=[Product.Status.APPROVED, Product.Status.PUBLISHED],
            )
            .exclude(pk=obj.pk)
            .select_related('category', 'brand')[:4]
        )
        return ProductPublicListSerializer(related, many=True, context=self.context).data


class ProductAdminSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    brand_name = serializers.CharField(source='brand.name', read_only=True)
    primary_image_resolved = serializers.SerializerMethodField()
    features = ProductFeatureSerializer(many=True, required=False)
    specifications = ProductSpecificationSerializer(many=True, required=False)
    gallery_images = ProductImageSerializer(many=True, read_only=True)
    datasheets = ProductDatasheetSerializer(many=True, required=False)

    class Meta:
        model = Product
        fields = [
            'id',
            'name',
            'slug',
            'model_number',
            'category',
            'category_name',
            'brand',
            'brand_name',
            'short_description',
            'detailed_description',
            'primary_image',
            'primary_image_url',
            'primary_image_resolved',
            'typical_applications',
            'research_source_url',
            'status',
            'is_featured',
            'display_order',
            'features',
            'specifications',
            'gallery_images',
            'datasheets',
            'created_at',
            'updated_at',
        ]

    def get_primary_image_resolved(self, obj: Product) -> str:
        if obj.primary_image:
            request = self.context.get('request')
            return request.build_absolute_uri(obj.primary_image.url) if request else obj.primary_image.url
        return obj.primary_image_url or ''

    def create(self, validated_data):
        features_data = validated_data.pop('features', [])
        specs_data = validated_data.pop('specifications', [])
        datasheets_data = validated_data.pop('datasheets', [])
        product = Product.objects.create(**validated_data)
        for idx, feat in enumerate(features_data):
            ProductFeature.objects.create(
                product=product,
                text=feat['text'],
                display_order=feat.get('display_order', idx),
            )
        for idx, spec in enumerate(specs_data):
            ProductSpecification.objects.create(
                product=product,
                label=spec['label'],
                value=spec['value'],
                display_order=spec.get('display_order', idx),
            )
        for ds in datasheets_data:
            ProductDatasheet.objects.create(product=product, **ds)
        return product

    def update(self, instance, validated_data):
        features_data = validated_data.pop('features', None)
        specs_data = validated_data.pop('specifications', None)
        datasheets_data = validated_data.pop('datasheets', None)

        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        if features_data is not None:
            instance.features.all().delete()
            for idx, feat in enumerate(features_data):
                ProductFeature.objects.create(
                    product=instance,
                    text=feat['text'],
                    display_order=feat.get('display_order', idx),
                )

        if specs_data is not None:
            instance.specifications.all().delete()
            for idx, spec in enumerate(specs_data):
                ProductSpecification.objects.create(
                    product=instance,
                    label=spec['label'],
                    value=spec['value'],
                    display_order=spec.get('display_order', idx),
                )

        if datasheets_data is not None:
            instance.datasheets.all().delete()
            for ds in datasheets_data:
                ProductDatasheet.objects.create(product=instance, **ds)

        return instance
