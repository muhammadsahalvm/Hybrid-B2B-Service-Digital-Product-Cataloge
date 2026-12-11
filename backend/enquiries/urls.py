from django.urls import path
from .views import PublicEnquirySubmitView

urlpatterns = [
    path('submit/', PublicEnquirySubmitView.as_view(), name='public-enquiry-submit'),
]
