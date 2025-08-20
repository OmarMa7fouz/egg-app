from django.urls import path
from . import views

app_name = 'egg_timer'
urlpatterns = [
    path('', views.egg_timer, name='egg_timer'),
]