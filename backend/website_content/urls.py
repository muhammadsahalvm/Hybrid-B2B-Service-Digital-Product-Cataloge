from django.urls import path
from .views import PublicPageContentListView, PublicWebsiteSettingsView

urlpatterns = [
    path('settings/', PublicWebsiteSettingsView.as_view(), name='public-website-settings'),
    path('pages/', PublicPageContentListView.as_view(), name='public-page-content'),
]
