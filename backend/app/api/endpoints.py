from fastapi import APIRouter, HTTPException
from app.schemas.payload import TeaPredictionRequest, TeaPredictionResponse
from app.services.ml_services import TeaAuctionMLService
import os

router = APIRouter()

MODEL_PATH = os.path.join(os.path.dirname(__file__), "..", "models", "tea_model.cbm")
try:
  ml_service = TeaAuctionMLService(MODEL_PATH)
except Exception as e:
  print(f"Warning: ML Service failed to initialize. Ensure the model exists. Error: {e}")

@router.post("/predict", response_model=TeaPredictionResponse)
async def predict_tea_price(request: TeaPredictionRequest):
  try:
    predicted_price, shap_plot_b64 = ml_service.predict_and_explain(request.model_dump())
    
    return TeaPredictionResponse(
      predicted_price_lkr=round(predicted_price, 2),
      explanation_plot_base64=shap_plot_b64
    )
  except Exception as e:
    raise HTTPException(status_code=500, detail=str(e))