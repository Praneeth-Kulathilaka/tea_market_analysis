import pandas as pd
from catboost import CatBoostRegressor
import shap
import matplotlib.pyplot as plt
import io
import base64
import os


class TeaAuctionMLService:
  def __init__(self, model_path: str):
    self.model = CatBoostRegressor()
    if not os.path.exists(model_path):
        raise FileNotFoundError(f"Model file not found at {model_path}")
    self.model.load_model(model_path)

    self.explainer = shap.TreeExplainer(self.model)

  def predict_and_explain(self, features: dict) -> tuple[float, str]:
    df_input = pd.DataFrame([features])

    predicted_price = self.model.predict(df_input)[0]

    shap_values = self.explainer(df_input)

    plt.figure(figsize=(8, 4))
    shap.plots.waterfall(shap_values[0], show=False)

    buf = io.BytesIO()
    plt.savefig(buf, format="png", bbox_inches="tight")
    plt.close()
    buf.seek(0)
    plot_base64 = base64.b64encode(buf.read()).decode("utf-8")

    return predicted_price, plot_base64
