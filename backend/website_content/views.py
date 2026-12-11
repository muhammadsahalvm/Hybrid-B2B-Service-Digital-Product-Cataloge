from rest_framework import generics, viewsets
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.permissions import IsStaffUser
from .models import PageContent, WebsiteSettings
from .serializers import PageContentSerializer, WebsiteSettingsSerializer


class PublicWebsiteSettingsView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        settings_obj = WebsiteSettings.get_solo()
        return Response(WebsiteSettingsSerializer(settings_obj).data)


class PublicPageContentListView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = PageContentSerializer
    pagination_class = None

    def get_queryset(self):
        qs = PageContent.objects.all().order_by('page_key', 'display_order', 'id')
        page_key = self.request.query_params.get('page_key')
        if page_key:
            qs = qs.filter(page_key=page_key)
        return qs


class AdminWebsiteSettingsView(APIView):
    permission_classes = [IsStaffUser]

    def get(self, request):
        settings_obj = WebsiteSettings.get_solo()
        return Response(WebsiteSettingsSerializer(settings_obj).data)

    def patch(self, request):
        settings_obj = WebsiteSettings.get_solo()
        serializer = WebsiteSettingsSerializer(settings_obj, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    def put(self, request):
        settings_obj = WebsiteSettings.get_solo()
        serializer = WebsiteSettingsSerializer(settings_obj, data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class AdminPageContentViewSet(viewsets.ModelViewSet):
    permission_classes = [IsStaffUser]
    serializer_class = PageContentSerializer
    queryset = PageContent.objects.all().order_by('page_key', 'display_order', 'id')
    filterset_fields = ['page_key', 'is_draft']
    pagination_class = None
