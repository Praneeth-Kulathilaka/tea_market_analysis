from pydantic import BaseModel, Field


class TeaPredictionRequest(BaseModel):
  Elevation_Region: str = Field(..., description="e.g., BEST WESTERNS, BEST UVAS")
  Tea_Grade: str = Field(..., description="e.g., BOP, BOPF, 1240-1380")
  Sale_Month: int = Field(..., ge=1, le=12, description="Month of the auction (1-12)")
  Sale_Week_Of_Year: int = Field(
      ..., ge=1, le=53, description="Week of the year (1-53)"
  )


class TeaPredictionResponse(BaseModel):
  predicted_price_lkr: float
  explanation_plot_base64: str
