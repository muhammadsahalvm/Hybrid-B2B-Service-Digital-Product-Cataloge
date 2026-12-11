from django.conf import settings
from django.contrib import admin
from django.contrib.sitemaps.views import sitemap
from django.http import HttpResponse, JsonResponse
from django.urls import include, path, re_path
from django.views.static import serve
from rest_framework.routers import DefaultRouter

from catalogue.views import AdminBrandViewSet, AdminCategoryViewSet, AdminProductViewSet
from enquiries.views import AdminEnquiryViewSet
from services.views import AdminServiceViewSet
from website_content.views import AdminPageContentViewSet, AdminWebsiteSettingsView
from .sitemaps import ProductSitemap, StaticViewSitemap

admin.site.site_header = 'Nova Technologies & Trading — Administration'
admin.site.site_title = 'Nova Admin'
admin.site.index_title = 'Corporate Website & Enquiry Management'

admin_router = DefaultRouter()
admin_router.register(r'catalogue/categories', AdminCategoryViewSet, basename='admin-categories')
admin_router.register(r'catalogue/brands', AdminBrandViewSet, basename='admin-brands')
admin_router.register(r'catalogue/products', AdminProductViewSet, basename='admin-products')
admin_router.register(r'services', AdminServiceViewSet, basename='admin-services')
admin_router.register(r'enquiries', AdminEnquiryViewSet, basename='admin-enquiries')
admin_router.register(r'content/pages', AdminPageContentViewSet, basename='admin-pages')

sitemaps = {
    'static': StaticViewSitemap,
    'products': ProductSitemap,
}


def health_check(request):
    return JsonResponse({'status': 'ok', 'service': 'nova-technologies-api'})


def robots_txt(request):
    lines = [
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin/',
        'Disallow: /admin-portal',
        'Disallow: /api/admin/',
        f'Sitemap: {request.build_absolute_uri("/sitemap.xml")}',
    ]
    return HttpResponse('\n'.join(lines), content_type='text/plain')


urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/health/', health_check, name='api-health'),
    path('api/auth/', include('accounts.urls')),
    path('api/catalogue/', include('catalogue.urls')),
    path('api/services/', include('services.urls')),
    path('api/enquiries/', include('enquiries.urls')),
    path('api/content/', include('website_content.urls')),
    path('api/admin/', include(admin_router.urls)),
    path('api/admin/content/settings/', AdminWebsiteSettingsView.as_view(), name='admin-website-settings'),
    path('sitemap.xml', sitemap, {'sitemaps': sitemaps}, name='django.contrib.sitemaps.views.sitemap'),
    path('robots.txt', robots_txt, name='robots-txt'),
]

# Serve public media files in development only (never serve private_enquiries/)
if settings.DEBUG:
    urlpatterns += [
        re_path(
            r'^media/(?!private_enquiries/)(?P<path>.*)$',
            serve,
            {'document_root': settings.MEDIA_ROOT},
        ),
    ]
