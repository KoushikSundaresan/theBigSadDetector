from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import pandas as pd
import os
from typing import Optional

app = FastAPI()

# Load models
# Paths are relative to the project root on Vercel
MODEL_PATH = os.path.join(os.getcwd(), "ml_models")
DEP_MODEL_PATH = os.path.join(MODEL_PATH, "depression_model.joblib")
STRESS_MODEL_PATH = os.path.join(MODEL_PATH, "stress_model.joblib")

try:
    dep_model = joblib.load(DEP_MODEL_PATH)
    stress_model = joblib.load(STRESS_MODEL_PATH)
    print("Models loaded successfully.")
except Exception as e:
    print(f"Error loading models: {e}")
    dep_model = None
    stress_model = None

class StudentData(BaseModel):
    Age: int
    Gender: str
    Department: str
    CGPA: float
    Sleep_Duration: float
    Study_Hours: float
    Social_Media_Hours: float
    Physical_Activity: float

@app.get("/api/health")
def health_check():
    return {"status": "ok", "models_loaded": dep_model is not None and stress_model is not None}

@app.post("/api/predict")
async def predict(data: StudentData):
    if not dep_model or not stress_model:
        raise HTTPException(status_code=500, detail="Models not loaded on server.")

    try:
        # Convert input to DataFrame
        input_dict = data.dict()
        df = pd.DataFrame([input_dict])

        # Feature Engineering (Interaction Terms)
        df['Academic_Pressure_Index'] = df['Study_Hours'] / (df['Sleep_Duration'] + 1)
        df['Lifestyle_Balance'] = df['Physical_Activity'] / (df['Social_Media_Hours'] + 1)

        # The models' pipelines (ColumnTransformer) handle scaling and encoding
        # We just need to ensure the columns are in the right order and match training features
        features = [
            'Age', 'Gender', 'Department', 'CGPA', 'Sleep_Duration', 
            'Study_Hours', 'Social_Media_Hours', 'Physical_Activity',
            'Academic_Pressure_Index', 'Lifestyle_Balance'
        ]
        
        X = df[features]

        # Predictions
        depression_pred = int(dep_model.predict(X)[0])
        # Depression probability (if model supports it)
        try:
            depression_prob = float(dep_model.predict_proba(X)[0][1])
        except:
            depression_prob = 1.0 if depression_pred == 1 else 0.0

        stress_level_pred = float(stress_model.predict(X)[0])

        return {
            "depression": {
                "detected": depression_pred == 1,
                "probability": round(depression_prob, 4)
            },
            "stress_level": round(stress_level_pred, 2),
            "status": "success"
        }

    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
