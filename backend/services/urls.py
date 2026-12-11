from django.urls import path
from .views import PublicServiceListView

urlpatterns = [
    path('', PublicServiceListView.as_view(), name='public-service-list'),
]
