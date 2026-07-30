import os
import joblib
import numpy as np
import math

BASE_DIR = os.path.dirname(
    os.path.dirname(__file__)
)

MODEL_DIR = os.path.join(
    BASE_DIR,
    "models"
)

# ==========================================
# Load Label Encoder
# ==========================================

label_encoder = joblib.load(
    os.path.join(
        MODEL_DIR,
        "label_encoder.pkl"
    )
)

# ==========================================
# Load Semua Model
# ==========================================

models = {}

for unit in label_encoder.classes_:

    models[unit] = joblib.load(

        os.path.join(

            MODEL_DIR,

            f"model_{unit}.pkl"

        )

    )

def predict(df):

    ranking = []

    for unit, model in models.items():

        probability = float(
            model.predict_proba(df)[0][1]
        )

        probability_percent = round(
            probability * 100,
            2
        )

        suitability_score = sigmoid_score(
            probability_percent
        )

        ranking.append({

            "unit": unit,

            "probability": probability_percent,

            "suitability_score": suitability_score,

            "recommendation": get_recommendation(
                suitability_score
            )

        })

    ranking = sorted(

        ranking,

        key=lambda x: x["suitability_score"],

        reverse=True

    )

    return ranking[:3]

def get_recommendation(suitability_score):

    if suitability_score >= 80:
        return "Sangat Direkomendasikan"

    elif suitability_score >= 65:
        return "Direkomendasikan"

    elif suitability_score >= 50:
        return "Cukup Direkomendasikan"

    else:
        return "Kurang Direkomendasikan"

def sigmoid_score(probability):

    x = probability / 100

    suitability_score = 100 / (
        1 + math.exp(-8 * (x - 0.30))
    )

    return round(suitability_score, 2)