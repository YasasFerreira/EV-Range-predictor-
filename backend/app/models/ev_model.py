import os
import joblib
import pandas as pd

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "../../models/ev_range_model.pkl")
model = joblib.load(MODEL_PATH)

def preprocess(data):
    df = pd.DataFrame([{
        'Speed': data['speed'],
        'Current': data['current'],
        'Total Voltage': data['total_voltage'],
        'Maximum Cell Temperature of Battery': data['max_battery_temp'],
        'Minimum Cell Temperature of Battery': data['min_battery_temp'],
        'Trip Time Length': data['trip_time_length']
    }])
    return df

def predict_range(data):
    df = preprocess(data)
    prediction = model.predict(df)
    return float(prediction[0])
