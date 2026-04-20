import pandas as pd
import numpy as np
import os

def generate_realistic_data(samples=5000):
    np.random.seed(42)
    
    # Generate random features
    screen_time = np.random.uniform(1, 15, samples)
    unlock_count = np.random.randint(20, 300, samples)
    social_media = np.random.uniform(0, 10, samples)
    gaming_time = np.random.uniform(0, 8, samples)
    sleep_duration = np.random.uniform(3, 10, samples)
    
    # Logic for a continuous "Addiction Score"
    # Normalizing inputs to 0-1 range roughly
    norm_screen = screen_time / 15
    norm_unlocks = unlock_count / 300
    norm_social = social_media / 10
    norm_gaming = gaming_time / 8
    norm_sleep = (10 - sleep_duration) / 7 # Less sleep = higher addiction
    
    # Total score (with some weights)
    total_score = (
        norm_screen * 0.35 + 
        norm_unlocks * 0.15 + 
        norm_social * 0.25 + 
        norm_gaming * 0.15 + 
        norm_sleep * 0.10
    )
    
    # Add noise
    total_score += np.random.normal(0, 0.05, samples)
    
    labels = []
    for s in total_score:
        if s < 0.35:
            labels.append('LOW')
        elif s < 0.65:
            labels.append('MODERATE')
        else:
            labels.append('HIGH')
            
    df = pd.DataFrame({
        'screen_time': screen_time,
        'unlock_count': unlock_count,
        'social_media': social_media,
        'gaming_time': gaming_time,
        'sleep_duration': sleep_duration,
        'label': labels
    })
    
    os.makedirs('data', exist_ok=True)
    df.to_csv('data/dataset.csv', index=False)
    print(f"Generated {len(df)} realistic samples.")
    print(df['label'].value_counts())

if __name__ == "__main__":
    generate_realistic_data(5000)
