from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.forms import AuthenticationForm
from django.contrib import messages

def home(request):
    return render(request, 'screens/home.html')

def login_view(request):
    if request.method == 'POST':
        form = AuthenticationForm(request, data=request.POST)
        if form.is_valid():
            username = form.cleaned_data.get('username')
            password = form.cleaned_data.get('password')
            user = authenticate(username=username, password=password)
            if user is not None:
                login(request, user)
                next_url = request.GET.get('next', '/')
                return redirect(next_url)
    else:
        form = AuthenticationForm()
    
    return render(request, 'screens/login.html', {'form': form})

def logout_view(request):
    logout(request)
    return redirect('/')

def breakfast_adjuster(request):
    return render(request, 'screens/breakfast_adjuster.html')

def contact(request):
    if request.method == 'POST':
        name = request.POST.get('name')
        email = request.POST.get('email')
        subject = request.POST.get('subject')
        message = request.POST.get('message')
        
        # Basic validation
        if not all([name, email, subject, message]):
            messages.error(request, 'Please fill in all required fields.')
            return render(request, 'screens/contact.html')
        
        # Here you would typically save to database or send email
        # For now, we'll just show a success message
        messages.success(request, f'Thank you for your message, {name}! We\'ll get back to you soon.')
        return render(request, 'screens/contact.html')
    
    return render(request, 'screens/contact.html')