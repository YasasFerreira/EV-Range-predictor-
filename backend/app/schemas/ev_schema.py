from pydantic import BaseModel

class EVInput(BaseModel):
    speed: float
    current: float
    total_voltage: float
    max_battery_temp: float
    min_battery_temp: float
    trip_time_length: float

class EVOutput(BaseModel):
    predicted_range_km: float
