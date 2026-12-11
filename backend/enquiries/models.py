import os
import uuid
from django.conf import settings
from django.db import models
from django.utils import timezone


def enquiry_attachment_upload_path(instance, filename: str) -> str:
    ext = os.path.splitext(filename)[1].lower()
    safe_name = f'{uuid.uuid4().hex}{ext}'
    return f'private_enquiries/{instance.enquiry.reference_number}/{safe_name}'


class Enquiry(models.Model):
    """Customer product or ELV project enquiry."""

    class EnquiryType(models.TextChoices):
        INDIVIDUAL_PRODUCT = 'individual_product', 'Individual Product Enquiry'
        BULK_SUPPLY = 'bulk_supply', 'Bulk Product Supply'
        ELV_INSTALLATION = 'elv_installation', 'ELV Installation Project'
        TECHNICAL_CONSULTATION = 'technical_consultation', 'Technical Consultation'
        OTHER = 'other', 'Other'

    class Status(models.TextChoices):
        NEW = 'new', 'New'
        CONTACTED = 'contacted', 'Contacted'
        IN_PROGRESS = 'in_progress', 'In Progress'
        COMPLETED = 'completed', 'Completed'
        ARCHIVED = 'archived', 'Archived'

    reference_number = models.CharField(max_length=32, unique=True, db_index=True, editable=False)
    full_name = models.CharField(max_length=150)
    company_name = models.CharField(max_length=180, blank=True)
    business_email = models.EmailField(max_length=254)
    phone_number = models.CharField(max_length=40)
    enquiry_type = models.CharField(
        max_length=40,
        choices=EnquiryType.choices,
        default=EnquiryType.INDIVIDUAL_PRODUCT,
    )
    product_category = models.CharField(max_length=150, blank=True)
    product_name = models.CharField(max_length=220, blank=True)
    quantity = models.CharField(max_length=80, blank=True)
    project_location = models.CharField(max_length=200, blank=True)
    project_description = models.TextField()
    additional_requirements = models.TextField(blank=True)
    consent_to_contact = models.BooleanField(default=False)

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.NEW,
        db_index=True,
    )
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user_agent = models.CharField(max_length=300, blank=True)
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Enquiry'
        verbose_name_plural = 'Enquiries'

    @classmethod
    def generate_reference_number(cls) -> str:
        date_part = timezone.localtime().strftime('%Y%m%d')
        random_part = uuid.uuid4().hex[:6].upper()
        return f'NV-{date_part}-{random_part}'

    def save(self, *args, **kwargs):
        if not self.reference_number:
            ref = self.generate_reference_number()
            while Enquiry.objects.filter(reference_number=ref).exists():
                ref = self.generate_reference_number()
            self.reference_number = ref
        super().save(*args, **kwargs)

    def __str__(self):
        return f'{self.reference_number} — {self.full_name}'


class EnquiryAttachment(models.Model):
    """Private file uploaded with an enquiry (never exposed publicly)."""

    enquiry = models.ForeignKey(
        Enquiry,
        on_delete=models.CASCADE,
        related_name='attachments',
    )
    file = models.FileField(upload_to=enquiry_attachment_upload_path)
    original_filename = models.CharField(max_length=255)
    file_size = models.PositiveIntegerField(default=0)
    content_type = models.CharField(max_length=120, blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['uploaded_at']

    def __str__(self):
        return f'{self.enquiry.reference_number} — {self.original_filename}'


class EnquiryNote(models.Model):
    """Internal admin note on an enquiry."""

    enquiry = models.ForeignKey(
        Enquiry,
        on_delete=models.CASCADE,
        related_name='notes',
    )
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='enquiry_notes',
    )
    note = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'Note on {self.enquiry.reference_number}'
