from django import forms

class TimerSettingsForm(forms.Form):
    egg_type = forms.ChoiceField(
        choices=[('soft', 'Soft Boiled'), ('medium', 'Medium Boiled'), ('hard', 'Hard Boiled')],
        widget=forms.Select(attrs={'class': 'timer-input'})
    )
    altitude = forms.IntegerField(
        label='Altitude (meters)',
        min_value=0,
        max_value=3000,
        initial=0,
        widget=forms.NumberInput(attrs={'class': 'timer-input'})
    )

class EggPreferencesForm(forms.Form):
    cooking_time = forms.IntegerField(
        label='Custom Time (minutes)',
        min_value=1,
        max_value=20,
        widget=forms.NumberInput(attrs={'class': 'timer-input'})
    )
    water_temp = forms.ChoiceField(
        choices=[('cold', 'Cold Water'), ('hot', 'Hot Water')],
        widget=forms.Select(attrs={'class': 'timer-input'})
    )