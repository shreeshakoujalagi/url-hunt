from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import os
import json
from datetime import datetime
import pandas as pd
import sys

# Add ml directory to path to import feature_extractor
sys.path.append(os.path.join(os.path.dirname(__file__), '..', 'ml'))
from feature_extractor import extract_features

app = FastAPI(title="URL HUNT API", version="1.0.0")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Model
MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'ml', 'phishing_model.pkl')
try:
    model = joblib.load(MODEL_PATH)
except Exception as e:
    print(f"Warning: Model not found at {MODEL_PATH}. You need to run train_model.py first.")
    model = None

HISTORY_FILE = os.path.join(os.path.dirname(__file__), '..', 'scan_history.json')

class ScanRequest(BaseModel):
    url: str

def load_history():
    if os.path.exists(HISTORY_FILE):
        with open(HISTORY_FILE, 'r') as f:
            try:
                return json.load(f)
            except:
                return []
    return []

def save_history(history):
    with open(HISTORY_FILE, 'w') as f:
        json.dump(history, f, indent=4)

@app.get("/")
def read_root():
    return {"message": "URL HUNT API is running."}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/scan")
def scan_url(request: ScanRequest):
    if not model:
        raise HTTPException(status_code=500, detail="ML Model not loaded.")
        
    url = request.url
    features = extract_features(url)
    
    # Convert features to dataframe for prediction
    features_df = pd.DataFrame([features])
    
    # Prediction
    prediction_prob = model.predict_proba(features_df)[0]
    phishing_prob = float(prediction_prob[1])
    
    # Confidence and Risk Level
    confidence = round(phishing_prob * 100, 2)
    if confidence >= 70:
        prediction_label = "Phishing"
        risk_level = "High"
        recommendation = "Avoid visiting this website. It exhibits strong phishing characteristics."
    elif confidence >= 40:
        prediction_label = "Suspicious"
        risk_level = "Medium"
        recommendation = "Proceed with caution. Do not enter sensitive information."
    else:
        prediction_label = "Safe"
        risk_level = "Low"
        confidence = round((1 - phishing_prob) * 100, 2) # Show confidence of being safe
        recommendation = "This URL appears to be safe."

    result = {
        "url": url,
        "prediction": prediction_label,
        "confidence": confidence,
        "risk_level": risk_level,
        "features": features,
        "recommendation": recommendation,
        "timestamp": datetime.now().isoformat()
    }
    
    # Save to history
    history = load_history()
    history.insert(0, result) # Add to beginning
    history = history[:100] # Keep only last 100
    save_history(history)
    
    return result

@app.get("/history")
def get_history():
    return {"history": load_history()}

@app.get("/stats")
def get_stats():
    history = load_history()
    total = len(history)
    safe = sum(1 for h in history if h['prediction'] == 'Safe')
    suspicious = sum(1 for h in history if h['prediction'] == 'Suspicious')
    phishing = sum(1 for h in history if h['prediction'] == 'Phishing')
    
    return {
        "total_scans": total,
        "safe_urls": safe,
        "suspicious_urls": suspicious,
        "phishing_urls": phishing
    }
