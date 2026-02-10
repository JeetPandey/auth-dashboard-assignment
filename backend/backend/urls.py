from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('admin/', admin.site.urls),

    # JWT refresh only (login moved to accounts)
    path('api/v1/auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # App URLs
    path('api/v1/', include('accounts.urls')),
    path('api/v1/', include('tasks.urls')),
]
