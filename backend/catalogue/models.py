from django.db import models
from django.utils.text import slugify


class ProductCategory(models.Model):
    """ELV / Electronics product category."""

    name = models.CharField(max_length=150, unique=True)
    slug = models.SlugField(max_length=160, unique=True, blank=True)
    short_name = models.CharField(max_length=80, blank=True)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to='categories/', blank=True, null=True)
    image_url = models.CharField(
        max_length=500,
        blank=True,
        help_text='Relative or external image path (e.g. /images/cat-cctv.jpg).',
    )
    display_order = models.PositiveIntegerField(default=0, db_index=True)
    is_published = models.BooleanField(default=True, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['display_order', 'name']
        verbose_name = 'Product Category'
        verbose_name_plural = 'Product Categories'

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        if not self.short_name:
            self.short_name = self.name
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Brand(models.Model):
    """Manufacturer brand in the Nova catalogue."""

    name = models.CharField(max_length=120, unique=True)
    slug = models.SlugField(max_length=140, unique=True, blank=True)
    description = models.TextField(blank=True)
    logo = models.ImageField(upload_to='brands/', blank=True, null=True)
    logo_url = models.CharField(max_length=500, blank=True)
    website_url = models.URLField(blank=True)
    categories = models.ManyToManyField(
        ProductCategory,
        related_name='brands',
        blank=True,
    )
    is_visible = models.BooleanField(default=True, db_index=True)
    display_order = models.PositiveIntegerField(default=0, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['display_order', 'name']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Product(models.Model):
    """ELV / Electronics product record with publication workflow."""

    class Status(models.TextChoices):
        DRAFT = 'draft', 'Draft'
        PROPOSED = 'proposed', 'Proposed'
        APPROVED = 'approved', 'Approved'
        PUBLISHED = 'published', 'Published'
        ARCHIVED = 'archived', 'Archived'

    name = models.CharField(max_length=220)
    slug = models.SlugField(max_length=240, unique=True, blank=True)
    model_number = models.CharField(max_length=120, db_index=True)
    category = models.ForeignKey(
        ProductCategory,
        on_delete=models.PROTECT,
        related_name='products',
    )
    brand = models.ForeignKey(
        Brand,
        on_delete=models.PROTECT,
        related_name='products',
    )
    short_description = models.CharField(max_length=400)
    detailed_description = models.TextField()
    primary_image = models.ImageField(upload_to='products/', blank=True, null=True)
    primary_image_url = models.CharField(
        max_length=500,
        blank=True,
        help_text='Fallback or static image path (e.g. /images/cat-cctv.jpg).',
    )
    typical_applications = models.TextField(blank=True)
    research_source_url = models.URLField(max_length=500, blank=True)
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.DRAFT,
        db_index=True,
    )
    is_featured = models.BooleanField(default=False, db_index=True)
    display_order = models.PositiveIntegerField(default=0, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['display_order', 'name']
        constraints = [
            models.UniqueConstraint(
                fields=['brand', 'model_number'],
                name='unique_brand_model_number',
            ),
        ]
        indexes = [
            models.Index(fields=['status', 'category']),
            models.Index(fields=['status', 'brand']),
        ]

    def save(self, *args, **kwargs):
        if not self.slug:
            base = slugify(f'{self.brand.name}-{self.model_number}-{self.name}')[:220]
            slug = base
            counter = 1
            while Product.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug = f'{base[:210]}-{counter}'
                counter += 1
            self.slug = slug
        super().save(*args, **kwargs)

    @property
    def is_publicly_visible(self) -> bool:
        return self.status in {self.Status.APPROVED, self.Status.PUBLISHED}

    def __str__(self):
        return f'{self.brand.name} {self.model_number} — {self.name}'


class ProductFeature(models.Model):
    """Key feature bullet for a product."""

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='features',
    )
    text = models.CharField(max_length=300)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['display_order', 'id']

    def __str__(self):
        return f'{self.product.model_number}: {self.text[:50]}'


class ProductSpecification(models.Model):
    """Verified technical specification key-value pair."""

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='specifications',
    )
    label = models.CharField(max_length=120)
    value = models.CharField(max_length=300)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['display_order', 'id']

    def __str__(self):
        return f'{self.product.model_number} | {self.label}: {self.value}'


class ProductImage(models.Model):
    """Additional gallery image for a product."""

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='gallery_images',
    )
    image = models.ImageField(upload_to='products/gallery/', blank=True, null=True)
    image_url = models.CharField(max_length=500, blank=True)
    alt_text = models.CharField(max_length=200, blank=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['display_order', 'id']

    def __str__(self):
        return f'{self.product.model_number} gallery #{self.id}'


class ProductDatasheet(models.Model):
    """Datasheet PDF upload or official manufacturer link."""

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='datasheets',
    )
    title = models.CharField(max_length=200, default='Product Datasheet')
    file = models.FileField(upload_to='datasheets/', blank=True, null=True)
    external_url = models.URLField(max_length=500, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['id']

    def __str__(self):
        return f'{self.product.model_number} — {self.title}'
