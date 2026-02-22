# 🍃 Colombo Tea Auction: AI Price Forecasting System

An end-to-end machine learning platform designed to forecast the price of tea at the Colombo Tea Auction. This system replaces subjective intuition with a data-driven CatBoost regression model, served via a containerized REST API and visualized through a modern web dashboard.



## 🎯 Project Overview
The Colombo Tea Auction is the world's largest single-origin tea auction. This project tackles the volatility of agricultural commodity pricing by forecasting the **Average Price (LKR) per kilogram** based on elevation, leaf grade, and seasonal market trends. 

To ensure transparency for estate managers, the system implements **SHAP (SHapley Additive exPlanations)** to provide real-time, visual interpretations of every prediction.

## ✨ Key Features
* **Custom Data Engineering:** Automated extraction and preprocessing pipeline converting 27 weeks of unstructured Forbes & Walker PDF market reports into a structured, continuous dataset.
* **Optimized ML Model:** Utilizes **CatBoost**, an algorithm specifically designed to handle highly categorical data natively without the memory bloat of one-hot encoding.
* **Explainable AI (XAI):** Generates dynamic SHAP Waterfall plots to explain the exact economic drivers behind every individual price prediction.
* **Enterprise Architecture:** A decoupled system featuring a robust FastAPI backend and a responsive Next.js frontend, fully containerized for reproducible execution.

## 🛠️ Tech Stack
* **Machine Learning Pipeline:** Python, Pandas, CatBoost, SHAP, Tabula-py, Scikit-Learn
* **Backend API:** FastAPI, Uvicorn, Pydantic, Docker
* **Frontend Dashboard:** Next.js (App Router), React, Tailwind CSS v4, TypeScript


