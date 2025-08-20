from django.shortcuts import render

# Create your views here.

def tutorial_view(request):
    return render(request, 'screens/tutorial.html')
