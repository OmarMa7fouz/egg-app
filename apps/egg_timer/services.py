def calculate_cooking_time(egg_type, altitude=0):
    base_times = {'soft': 240, 'medium': 360, 'hard': 540}  # Seconds
    altitude_adjustment = altitude * 0.5  # Add 0.5 seconds per meter
    return base_times.get(egg_type, 300) + altitude_adjustment

def adjust_for_water_temp(base_time, water_temp):
    return base_time + (30 if water_temp == 'cold' else 0)  # Add 30 seconds for cold water