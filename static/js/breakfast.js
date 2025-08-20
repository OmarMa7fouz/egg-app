// Breakfast Color Adjuster JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Add breakfast-page class to body
    document.body.classList.add('breakfast-page');
    
    const bgImage = document.getElementById('bgImage');
    const brightnessSlider = document.getElementById('brightness');
    const contrastSlider = document.getElementById('contrast');
    const saturationSlider = document.getElementById('saturation');
    const hueSlider = document.getElementById('hue');
    const blurSlider = document.getElementById('blur');
    
    const brightnessValue = document.getElementById('brightnessValue');
    const contrastValue = document.getElementById('contrastValue');
    const saturationValue = document.getElementById('saturationValue');
    const hueValue = document.getElementById('hueValue');
    const blurValue = document.getElementById('blurValue');
    
    const presetButtons = document.querySelectorAll('.preset-btn');
    
    function updateFilter() {
        const brightness = brightnessSlider.value;
        const contrast = contrastSlider.value;
        const saturation = saturationSlider.value;
        const hue = hueSlider.value;
        const blur = blurSlider.value;
        
        bgImage.style.filter = `
            brightness(${brightness}%) 
            contrast(${contrast}%) 
            saturate(${saturation}%) 
            hue-rotate(${hue}deg) 
            blur(${blur}px)
        `;
        
        brightnessValue.textContent = `${brightness}%`;
        contrastValue.textContent = `${contrast}%`;
        saturationValue.textContent = `${saturation}%`;
        hueValue.textContent = `${hue}deg`;
        blurValue.textContent = `${blur}px`;
    }
    
    // Add event listeners to sliders
    brightnessSlider.addEventListener('input', updateFilter);
    contrastSlider.addEventListener('input', updateFilter);
    saturationSlider.addEventListener('input', updateFilter);
    hueSlider.addEventListener('input', updateFilter);
    blurSlider.addEventListener('input', updateFilter);
    
    // Add event listeners to preset buttons
    presetButtons.forEach(button => {
        button.addEventListener('click', function() {
            brightnessSlider.value = this.dataset.brightness;
            contrastSlider.value = this.dataset.contrast;
            saturationSlider.value = this.dataset.saturation;
            hueSlider.value = this.dataset.hue;
            blurSlider.value = this.dataset.blur;
            
            updateFilter();
            
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Initialize with default values
    updateFilter();
    
    // Add smooth transitions when page loads
    setTimeout(() => {
        bgImage.style.transition = 'filter 0.5s ease';
    }, 100);
});

// Clean up when leaving the page
window.addEventListener('beforeunload', function() {
    document.body.classList.remove('breakfast-page');
});
