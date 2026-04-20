import pickle
import numpy as np
import os

def test_model():
    model_path = os.path.join("model", "model.pkl")
    scaler_path = os.path.join("model", "scaler.pkl")
    map_path = os.path.join("model", "label_map.pkl")
    
    with open(model_path, 'rb') as f:
        model = pickle.load(f)
    with open(scaler_path, 'rb') as f:
        scaler = pickle.load(f)
    with open(map_path, 'rb') as f:
        label_map = pickle.load(f)
        
    inv_map = {v: k for k, v in label_map.items()}
    
    # High usage test case
    high_usage = np.array([[15.0, 200, 10.0, 7.0, 4.0]])
    high_scaled = scaler.transform(high_usage)
    high_pred = model.predict(high_scaled)
    print(f"High Usage (15h screen): Predicted Index {high_pred[0]} ({inv_map[high_pred[0]]})")
    
    # Low usage test case
    low_usage = np.array([[1.0, 20, 0.5, 0.0, 8.5]])
    low_scaled = scaler.transform(low_usage)
    low_pred = model.predict(low_scaled)
    print(f"Low Usage (1h screen): Predicted Index {low_pred[0]} ({inv_map[low_pred[0]]})")

if __name__ == "__main__":
    test_model()
