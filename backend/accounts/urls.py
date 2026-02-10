from django.urls import path
from .views import EmailTokenObtainPairView, SignupView, ProfileView

urlpatterns = [
    path('auth/signup/', SignupView.as_view()),
    path('auth/login/', EmailTokenObtainPairView.as_view(), name='login'),
    path('me/', ProfileView.as_view(), name='profile'),
]
