import pandas as pd
import numpy as np
from sklearn.neural_network import MLPClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import pickle
import os

def train_model():
    data_path = os.path.join('data', 'dataset.csv')
    if not os.path.exists(data_path):
        print("Data not found.")
        return

    df = pd.read_csv(data_path)
    
    # Features and labels
    X = df.drop('label', axis=1).values
    y = df['label'].values
    
    # Explicit mapping for consistency
    label_map = {'LOW': 0, 'MODERATE': 1, 'HIGH': 2}
    y_encoded = np.array([label_map[label] for label in y])
    
    # Shuffle and split
    X_train, X_test, y_train, y_test = train_test_split(X, y_encoded, test_size=0.15, random_state=42)
    
    # Scale
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # ANN Model (MLP)
    # Using more robust parameters
    model = MLPClassifier(
        hidden_layer_sizes=(64, 32, 16),
        activation='relu',
        solver='adam',
        alpha=0.001,
        batch_size='auto',
        learning_rate='constant',
        learning_rate_init=0.001,
        max_iter=1000,
        shuffle=True,
        random_state=42,
        verbose=False
    )
    
    print("Training robust ANN model...")
    model.fit(X_train_scaled, y_train)
    
    # Evaluate
    train_acc = model.score(X_train_scaled, y_train)
    test_acc = model.score(X_test_scaled, y_test)
    print(f"Train Accuracy: {train_acc:.4f}")
    print(f"Test Accuracy: {test_acc:.4f}")
    
    # Save artifacts
    os.makedirs('model', exist_ok=True)
    with open(os.path.join('model', 'model.pkl'), 'wb') as f:
        pickle.dump(model, f)
    with open(os.path.join('model', 'scaler.pkl'), 'wb') as f:
        pickle.dump(scaler, f)
    
    # Save the explicit label map as a replacement for LabelEncoder
    with open(os.path.join('model', 'label_map.pkl'), 'wb') as f:
        pickle.dump(label_map, f)
        
    print("Model assets saved successfully.")

if __name__ == "__main__":
    train_model()
