from django.contrib.auth import get_user_model
from django.core.management import call_command
from django.test import TestCase
from rest_framework.test import APIClient

from catalogue.models import Brand, Product, ProductCategory
from services.models import Service

User = get_user_model()


class CatalogueAndSeedTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        call_command('seed_nova_data')
        self.admin = User.objects.create_superuser(
            username='nova_admin',
            email='admin@example.com',
            password='StrongPassword!234',
        )

    def test_seed_creates_6_categories_12_brands_6_services_30_published_products(self):
        self.assertEqual(ProductCategory.objects.count(), 6)
        self.assertEqual(Brand.objects.count(), 12)
        self.assertEqual(Service.objects.count(), 6)
        self.assertEqual(Product.objects.count(), 30)
        self.assertEqual(Product.objects.filter(status=Product.Status.PUBLISHED).count(), 30)

    def test_public_catalogue_hides_unpublished_products_until_published(self):
        # Archive one product and verify public catalogue returns 29
        product = Product.objects.first()
        self.client.force_authenticate(user=self.admin)
        arch_res = self.client.post(f'/api/admin/catalogue/products/{product.id}/archive/')
        self.assertEqual(arch_res.status_code, 200)

        self.client.force_authenticate(user=None)
        res_before = self.client.get('/api/catalogue/products/')
        self.assertEqual(res_before.status_code, 200)
        self.assertEqual(len(res_before.data['results']), 29)

        # Re-publish and verify it returns 30
        self.client.force_authenticate(user=self.admin)
        pub_res = self.client.post(f'/api/admin/catalogue/products/{product.id}/publish/')
        self.assertEqual(pub_res.status_code, 200)

        self.client.force_authenticate(user=None)
        res_after = self.client.get('/api/catalogue/products/')
        self.assertEqual(res_after.status_code, 200)
        self.assertEqual(len(res_after.data['results']), 30)

        # Detail endpoint works
        detail_res = self.client.get(f'/api/catalogue/products/{product.slug}/')
        self.assertEqual(detail_res.status_code, 200)
        self.assertEqual(detail_res.data['model_number'], product.model_number)
