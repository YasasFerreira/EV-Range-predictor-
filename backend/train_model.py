import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
import joblib

# Load CSV dataset
df = pd.read_csv("data/ev_trip_data.csv")

# Select input features & target
X = df[['Speed', 'Current', 'Total Voltage',
        'Maximum Cell Temperature of Battery', 
        'Minimum Cell Temperature of Battery',
        'Trip Time Length']]
y = df['Trip Distance']  # or calculate range

# Split train/test
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train Random Forest
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Save trained model
joblib.dump(model, "models/ev_range_model.pkl")
print("Model trained and saved!")


