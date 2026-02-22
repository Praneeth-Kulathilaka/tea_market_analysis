import { PredictionResponse } from "@/lib/api";

export default function ResultCard({ result, isLoading }: { result: PredictionResponse | null, isLoading: boolean }) {
  if (isLoading) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-400 animate-pulse space-y-4">
        <div className="w-16 h-16 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
        <p>Running CatBoost inference and calculating SHAP values...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="h-full flex items-center justify-center text-gray-400 text-center">
        <p>Input tea batch parameters on the left to generate a market forecast and feature analysis.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-6 text-center">
        <p className="text-emerald-800 font-medium uppercase tracking-wider text-sm mb-1">Estimated Auction Value</p>
        <h3 className="text-4xl font-extrabold text-emerald-900">
          Rs. {result.predicted_price_lkr.toLocaleString()} <span className="text-xl font-medium text-emerald-700">/ kg</span>
        </h3>
      </div>

      {/* SHAP Explainability Plot */}
      <div>
        <h4 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-4">Market Driver Analysis (SHAP)</h4>
        <p className="text-sm text-gray-500 mb-4">
          This waterfall plot explains exactly how each specific feature (Region, Grade, Seasonality) pushed the predicted price up or down from the baseline market average.
        </p>
        <div className="bg-white border rounded-lg p-4 flex justify-center shadow-inner">
          <img 
            src={`data:image/png;base64,${result.explanation_plot_base64}`} 
            alt="SHAP Feature Importance Plot" 
            className="max-w-full h-auto rounded"
          />
        </div>
      </div>
    </div>
  );
}