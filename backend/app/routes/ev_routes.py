from fastapi import APIRouter
from app.schemas.ev_schema import EVInput, EVOutput
from app.models.ev_model import predict_range

router = APIRouter()

@router.post("/predict", response_model=EVOutput)
def predict(input_data: EVInput):
    predicted = predict_range(input_data.dict())
    return {"predicted_range_km": predicted}
