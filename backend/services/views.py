from rest_framework import generics, viewsets
from rest_framework.permissions import AllowAny

from accounts.permissions import IsStaffUser
from .models import Service
from .serializers import ServiceAdminSerializer, ServicePublicSerializer


class PublicServiceListView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = ServicePublicSerializer
    pagination_class = None

    def get_queryset(self):
        return Service.objects.filter(status=Service.Status.PUBLISHED).order_by('display_order', 'title')


class AdminServiceViewSet(viewsets.ModelViewSet):
    permission_classes = [IsStaffUser]
    serializer_class = ServiceAdminSerializer
    queryset = Service.objects.all().order_by('display_order', 'title')
    pagination_class = None
