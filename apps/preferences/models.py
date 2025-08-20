from django.db import models
from django.contrib.auth.models import User

class UserPreferences(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    preferred_egg_size = models.CharField(
        max_length=10,
        choices=[
            ('small', 'Small'),
            ('medium', 'Medium'),
            ('large', 'Large'),
            ('xlarge', 'Extra Large')
        ],
        default='large',
        verbose_name='Preferred Egg Size'
    )
    preferred_doneness = models.CharField(
        max_length=10,
        choices=[
            ('soft', 'Soft Boiled'),
            ('medium', 'Medium Boiled'),
            ('hard', 'Hard Boiled')
        ],
        default='medium',
        verbose_name='Preferred Doneness'
    )
    altitude = models.PositiveIntegerField(
        default=0,
        help_text='Altitude in feet above sea level',
        verbose_name='Altitude'
    )
    sound_notifications = models.BooleanField(
        default=True,
        verbose_name='Sound Notifications'
    )
    visual_notifications = models.BooleanField(
        default=True,
        verbose_name='Visual Notifications'
    )

    def __str__(self):
        return f"Preferences for {self.user.username}"