from django.shortcuts import render

def egg_timer(request):
    return render(request, 'screens/boiling_timer.html')