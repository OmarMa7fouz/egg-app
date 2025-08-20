from django.urls import path, include
from . import views

app_name = 'core'
urlpatterns = [
    path('', views.home, name='home'),
    path('login/', views.login_view, name='login'),
    path('logout/', views.logout_view, name='logout'),
    path('breakfast/', views.breakfast_adjuster, name='breakfast_adjuster'),
    path('contact/', views.contact, name='contact'),
    path('preferences/', include('apps.preferences.urls')),
]           