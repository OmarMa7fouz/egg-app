from django import forms
from .models import UserPreferences

class PreferencesForm(forms.ModelForm):
    class Meta:
        model = UserPreferences
        fields = ['preferred_egg_size', 'preferred_doneness', 'altitude', 'sound_notifications', 'visual_notifications']
        widgets = {
            'preferred_egg_size': forms.Select(attrs={'class': 'form-select'}),
            'preferred_doneness': forms.Select(attrs={'class': 'form-select'}),
            'altitude': forms.NumberInput(attrs={'class': 'form-input', 'min': '0', 'max': '30000'}),
            'sound_notifications': forms.CheckboxInput(attrs={'class': 'form-checkbox'}),
            'visual_notifications': forms.CheckboxInput(attrs={'class': 'form-checkbox'}),
        }