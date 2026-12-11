from django.db.models import Q
from rest_framework import generics, status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from accounts.permissions import IsStaffUser
from .models import Brand, Product, ProductCategory
from .serializers import (
    BrandAdminSerializer,
    BrandPublicSerializer,
    ProductAdminSerializer,
    ProductCategoryAdminSerializer,
    ProductCategoryPublicSerializer,
    ProductPublicDetailSerializer,
    ProductPublicListSerializer,
)


class PublicCategoryListView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = ProductCategoryPublicSerializer
    pagination_class = None

    def get_queryset(self):
        return ProductCategory.objects.filter(is_published=True).order_by('display_order', 'name')


class PublicBrandListView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = BrandPublicSerializer
    pagination_class = None

    def get_queryset(self):
        qs = Brand.objects.filter(is_visible=True).prefetch_related('categories').order_by('display_order', 'name')
        category_slug = self.request.query_params.get('category')
        if category_slug:
            qs = qs.filter(categories__slug=category_slug).distinct()
        return qs


class PublicProductListView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = ProductPublicListSerializer

    def get_queryset(self):
        qs = (
            Product.objects.filter(
                status__in=[Product.Status.APPROVED, Product.Status.PUBLISHED],
                category__is_published=True,
                brand__is_visible=True,
            )
            .select_related('category', 'brand')
            .order_by('display_order', 'name')
        )

        category = self.request.query_params.get('category')
        if category and category != 'all':
            qs = qs.filter(category__slug=category)

        brand = self.request.query_params.get('brand')
        if brand and brand != 'all':
            qs = qs.filter(Q(brand__slug=brand) | Q(brand__name__iexact=brand))

        featured = self.request.query_params.get('featured')
        if featured and featured.lower() == 'true':
            qs = qs.filter(is_featured=True)

        search = (self.request.query_params.get('search') or '').strip()
        if search:
            qs = qs.filter(
                Q(name__icontains=search)
                | Q(model_number__icontains=search)
                | Q(short_description__icontains=search)
                | Q(brand__name__icontains=search)
                | Q(category__name__icontains=search)
            )
        return qs


class PublicProductDetailView(generics.RetrieveAPIView):
    permission_classes = [AllowAny]
    serializer_class = ProductPublicDetailSerializer
    lookup_field = 'slug'

    def get_queryset(self):
        return Product.objects.filter(
            status__in=[Product.Status.APPROVED, Product.Status.PUBLISHED],
            category__is_published=True,
            brand__is_visible=True,
        ).select_related('category', 'brand').prefetch_related(
            'features', 'specifications', 'gallery_images', 'datasheets'
        )


# --- Admin ViewSets ---

class AdminCategoryViewSet(viewsets.ModelViewSet):
    permission_classes = [IsStaffUser]
    serializer_class = ProductCategoryAdminSerializer
    queryset = ProductCategory.objects.all().order_by('display_order', 'name')
    pagination_class = None


class AdminBrandViewSet(viewsets.ModelViewSet):
    permission_classes = [IsStaffUser]
    serializer_class = BrandAdminSerializer
    queryset = Brand.objects.prefetch_related('categories').all().order_by('display_order', 'name')
    pagination_class = None


class AdminProductViewSet(viewsets.ModelViewSet):
    permission_classes = [IsStaffUser]
    serializer_class = ProductAdminSerializer
    queryset = (
        Product.objects.select_related('category', 'brand')
        .prefetch_related('features', 'specifications', 'gallery_images', 'datasheets')
        .all()
        .order_by('category__display_order', 'display_order', 'name')
    )
    filterset_fields = ['status', 'category', 'brand', 'is_featured']
    search_fields = ['name', 'model_number', 'short_description', 'brand__name', 'category__name']

    @action(detail=True, methods=['post'])
    def publish(self, request, pk=None):
        product = self.get_object()
        product.status = Product.Status.PUBLISHED
        product.save(update_fields=['status', 'updated_at'])
        return Response(self.get_serializer(product).data)

    @action(detail=True, methods=['post'])
    def archive(self, request, pk=None):
        product = self.get_object()
        product.status = Product.Status.ARCHIVED
        product.save(update_fields=['status', 'updated_at'])
        return Response(self.get_serializer(product).data)

    @action(detail=False, methods=['post'], url_path='bulk-status')
    def bulk_status(self, request):
        ids = request.data.get('ids') or []
        new_status = request.data.get('status')
        if new_status not in dict(Product.Status.choices):
            return Response(
                {'detail': 'Invalid product status.'},
                status=status.HTTP_400_BAD_REQUEST,
            )
        updated = Product.objects.filter(id__in=ids).update(status=new_status)
        return Response({'updated': updated, 'status': new_status})
