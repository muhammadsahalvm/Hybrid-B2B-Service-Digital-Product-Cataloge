from django.contrib.sitemaps import Sitemap
from catalogue.models import Product


class StaticViewSitemap(Sitemap):
    priority = 0.8
    changefreq = 'weekly'

    def items(self):
        return ['/', '/about', '/products', '/contact']

    def location(self, item):
        return item


class ProductSitemap(Sitemap):
    changefreq = 'weekly'
    priority = 0.7

    def items(self):
        return Product.objects.filter(
            status__in=[Product.Status.APPROVED, Product.Status.PUBLISHED],
            category__is_published=True,
            brand__is_visible=True,
        )

    def lastmod(self, obj):
        return obj.updated_at

    def location(self, obj):
        return f'/products/{obj.slug}'
