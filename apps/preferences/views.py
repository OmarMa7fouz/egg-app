from django.shortcuts import render, redirect
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from .forms import PreferencesForm
from .models import UserPreferences

@login_required
def preferences_view(request):
    try:
        preferences = request.user.userpreferences
    except UserPreferences.DoesNotExist:
        preferences = UserPreferences(user=request.user)
    
    if request.method == 'POST':
        form = PreferencesForm(request.POST, instance=preferences)
        if form.is_valid():
            form.save()
            messages.success(request, 'Your preferences have been saved successfully! 🥚')
            return redirect('preferences:preferences')
    else:
        form = PreferencesForm(instance=preferences)
    
    return render(request, 'screens/preferences.html', {'form': form})