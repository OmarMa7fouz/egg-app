document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.preference-form');
    
    if (form) {
        // Load saved preferences
        const savedPrefs = JSON.parse(localStorage.getItem('eggPreferences') || '{}');
        
        // Apply saved preferences to form
        if (savedPrefs.egg_size) {
            document.querySelector(`input[name="egg_size"][value="${savedPrefs.egg_size}"]`).checked = true;
        }
        
        if (savedPrefs.doneness) {
            document.querySelector(`input[name="doneness"][value="${savedPrefs.doneness}"]`).checked = true;
        }
        
        if (savedPrefs.altitude) {
            document.getElementById('altitude').value = savedPrefs.altitude;
        }
        
        if (savedPrefs.units) {
            document.querySelector(`input[name="units"][value="${savedPrefs.units}"]`).checked = true;
        }
        
        // Save preferences on form submit
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const preferences = {
                egg_size: form.querySelector('input[name="egg_size"]:checked').value,
                doneness: form.querySelector('input[name="doneness"]:checked').value,
                altitude: document.getElementById('altitude').value,
                units: form.querySelector('input[name="units"]:checked').value
            };
            
            localStorage.setItem('eggPreferences', JSON.stringify(preferences));
            
            // Show confirmation
            alert('Preferences saved successfully!');
        });
    }
});