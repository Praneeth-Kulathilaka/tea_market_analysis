import pandas as pd
import numpy as np
from catboost import CatBoostRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, mean_absolute_error
import shap
import matplotlib.pyplot as plt
import os

df = pd.read_csv("colombo_tea_auction_dataset.csv")

categorical_features = ["Elevation_Region", "Tea_Grade"]
df[categorical_features] = df[categorical_features].astype(str)

X = df[["Elevation_Region", "Tea_Grade", "Sale_Month", "Sale_Week_Of_Year"]]
y = df["Average_Price_LKR"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Train the CatBoost Model
print("Training Tuned CatBoost Model...")
model = CatBoostRegressor(
    iterations=800,              
    learning_rate=0.03,         
    depth=5,                     
    l2_leaf_reg=5,               
    cat_features=categorical_features,
    od_type='Iter',              
    od_wait=50,                  
    verbose=100
)

model.fit(X_train, y_train, eval_set=(X_test, y_test))

predictions = model.predict(X_test)
rmse = np.sqrt(mean_squared_error(y_test, predictions))
mae = mean_absolute_error(y_test, predictions)

print("\n--- MODEL EVALUATION ---")
print(f"Root Mean Square Error (RMSE): {rmse:.2f} LKR")
print(f"Mean Absolute Error (MAE): {mae:.2f} LKR")

# Explainability with SHAP
print("\nGenerating SHAP Explainability Plots...")
explainer = shap.TreeExplainer(model)
shap_values = explainer.shap_values(X_test)

plt.figure()
shap.summary_plot(shap_values, X_test, show=False)
plt.savefig("shap_summary_plot.png", bbox_inches="tight")

model.save_model("tea_model.cbm")
print("\nModel successfully saved")
