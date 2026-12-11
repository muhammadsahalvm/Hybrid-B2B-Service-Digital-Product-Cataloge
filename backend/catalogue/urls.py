from django.urls import path
from .views import (
    PublicBrandListView,
    PublicCategoryListView,
    PublicProductDetailView,
    PublicProductListView,
)

urlpatterns = [
    path('categories/', PublicCategoryListView.as_view(), name='public-category-list'),
    path('brands/', PublicBrandListView.as_view(), name='public-brand-list'),
    path('products/', PublicProductListView.as_view(), name='public-product-list'),
    path('products/<slug:slug>/', PublicProductDetailView.as_view(), name='public-product-detail'),
]
