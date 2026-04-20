from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import numpy as np
import pickle
import os
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Digital Detox API")

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables for model and scaler
model = None
scaler = None
label_map = None

def load_assets():
    global model, scaler, label_map
    model_path = os.path.join("model", "model.pkl")
    scaler_path = os.path.join("model", "scaler.pkl")
    map_path = os.path.join("model", "label_map.pkl")
    
    if os.path.exists(model_path) and os.path.exists(scaler_path) and os.path.exists(map_path):
        with open(model_path, 'rb') as f:
            model = pickle.load(f)
        with open(scaler_path, 'rb') as f:
            scaler = pickle.load(f)
        with open(map_path, 'rb') as f:
            label_map = pickle.load(f)
        print("Model assets loaded successfully.")
    else:
        print("Model assets not found.")

@app.on_event("startup")
async def startup_event():
    load_assets()

class PredictionInput(BaseModel):
    screen_time: float
    unlock_count: int
    social_media: float
    gaming_time: float
    sleep_duration: float

@app.get("/")
def read_root():
    return {"message": "Digital Detox API is running"}

@app.post("/predict")
async def predict(data: PredictionInput):
    if model is None or scaler is None or label_map is None:
        raise HTTPException(status_code=500, detail="Model not loaded. Try again later.")
    
    try:
        # Prepare input
        input_data = np.array([[
            data.screen_time,
            data.unlock_count,
            data.social_media,
            data.gaming_time,
            data.sleep_duration
        ]])
        
        # Scale
        input_scaled = scaler.transform(input_data)
        
        # Predict
        prediction_probs = model.predict_proba(input_scaled)
        class_idx = int(np.argmax(prediction_probs[0]))
        confidence = float(np.max(prediction_probs[0]))
        
        # Get label (Invert map)
        inv_map = {v: k for k, v in label_map.items()}
        label = inv_map.get(class_idx, "UNKNOWN")
        
        # Scoring logic (Synchronized with ML logic)
        norm_screen = data.screen_time / 15
        norm_unlocks = data.unlock_count / 300
        norm_social = data.social_media / 10
        norm_gaming = data.gaming_time / 8
        norm_sleep = (10 - data.sleep_duration) / 7
        
        raw_score = (
            norm_screen * 0.35 + 
            norm_unlocks * 0.15 + 
            norm_social * 0.25 + 
            norm_gaming * 0.15 + 
            norm_sleep * 0.10
        )
        # Scale to 0-100
        score = min(100, max(0, raw_score * 100))
        
        recommendations = {
            "LOW": [
                "Great job! Your digital habits seem healthy.",
                "Continue maintaining your current routine.",
                "Consider setting a weekly 'digital detox' hour to stay mindful."
            ],
            "MODERATE": [
                "You're in the warning zone. Try reducing social media usage by 30 mins.",
                "Set app timers for your most-used apps.",
                "Try to keep your phone in another room during sleep."
            ],
            "HIGH": [
                "Immediate action recommended: Your mobile usage is very high.",
                "Enable 'Focus Mode' during work/study hours.",
                "Unsubscribe from non-essential notifications.",
                "Seek offline hobbies like reading or physical exercise."
            ]
        }
        
        return {
            "prediction": label,
            "confidence": round(confidence * 100, 2),
            "score": round(score, 1),
            "recommendations": recommendations.get(label, []),
            "status": "success"
        }
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
