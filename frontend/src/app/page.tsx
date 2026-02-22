"use client";
import { useState } from "react";
import PredictionForm from "@/components/PredictionForm";
import ResultCard from "@/components/ResultCard";
import { fetchTeaPrediction, PredictionResponse } from "@/lib/api";

export default function Dashboard() {
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePredict = async (formData: any) => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchTeaPrediction(formData);
      setResult(data);
    } catch (err) {
      setError("Failed to connect to the prediction engine. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans text-gray-800">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-emerald-900">Colombo Tea Auction</h1>
        <p className="text-gray-500">AI-Powered Price Forecasting & Market Analytics</p>
      </div>

      {/* Split Card Layout */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-4 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold mb-4 border-b pb-2">Batch Parameters</h2>
          <PredictionForm onSubmit={handlePredict} isLoading={loading} />
          {error && <p className="mt-4 text-sm text-red-500 bg-red-50 p-3 rounded">{error}</p>}
        </div>

        {/* Right Column: Results & XAI */}
        <div className="lg:col-span-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <ResultCard result={result} isLoading={loading} />
        </div>

      </div>
    </div>
  );
}