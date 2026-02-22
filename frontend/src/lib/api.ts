export interface PredictionRequest {
  Elevation_Region: string;
  Tea_Grade: string;
  Sale_Month: number;
  Sale_Week_Of_Year: number;
}

export interface PredictionResponse {
  predicted_price_lkr: number;
  explanation_plot_base64: string;
}

export async function fetchTeaPrediction(data: PredictionRequest): Promise<PredictionResponse> {
  const response = await fetch('http://localhost:8000/api/v1/predict', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch prediction from the ML backend.');
  }

  return response.json();
}