from django.urls import path
from .views import AdminLoginView, AdminLogoutView, AdminMeView, CsrfTokenView

urlpatterns = [
    path('csrf/', CsrfTokenView.as_view(), name='auth-csrf'),
    path('login/', AdminLoginView.as_view(), name='auth-login'),
    path('logout/', AdminLogoutView.as_view(), name='auth-logout'),
    path('me/', AdminMeView.as_view(), name='auth-me'),
]
