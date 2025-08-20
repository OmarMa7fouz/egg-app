from django.contrib import admin
from .models import UserPreferences

@admin.register(UserPreferences)
class UserPreferencesAdmin(admin.ModelAdmin):
    list_display = ['user', 'preferred_egg_size', 'preferred_doneness', 'altitude', 'sound_notifications', 'visual_notifications']
    list_filter = ['preferred_egg_size', 'preferred_doneness', 'sound_notifications', 'visual_notifications']
    search_fields = ['user__username', 'user__email']
    ordering = ['user__username']
