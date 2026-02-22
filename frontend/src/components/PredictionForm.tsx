"use client";
import { useState } from "react";

// We define the translation map. 
// The Keys are what the user sees, the Values are what the CatBoost model expects.
const gradeMapping: Record<string, string> = {
  "BOP (Broken Orange Pekoe)": "1240-1380",
  "BOPF (BOP Fannings)": "1420-1600",
  "PEKOE": "1460 - 1700",
  "DUST": "1140-1400",
  "FBOP (Flowery BOP)": "1260-1650"
};

export default function PredictionForm({ onSubmit, isLoading }: { onSubmit: any, isLoading: boolean }) {
  // Default states
  const [formData, setFormData] = useState({
    Elevation_Region: "BEST UVAS",
    Tea_Grade: "BOP (Broken Orange Pekoe)",
    Sale_Month: 8,
    Sale_Week_Of_Year: 32,
  });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    
    const translatedGrade = gradeMapping[formData.Tea_Grade];

    onSubmit({
      Elevation_Region: formData.Elevation_Region,
      Tea_Grade: translatedGrade, 
      Sale_Month: parseInt(String(formData.Sale_Month)),
      Sale_Week_Of_Year: parseInt(String(formData.Sale_Week_Of_Year)),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Elevation Region</label>
        <select 
          name="Elevation_Region" 
          value={formData.Elevation_Region} 
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2.5 bg-gray-50 focus:ring-emerald-500 focus:border-emerald-500"
        >
          <option value="BEST UVAS">Best Uvas</option>
          <option value="BELOW BEST WESTERNS">Below Best Westerns</option>
          <option value="NUWARA ELIYAS">Nuwara Eliyas</option>
          <option value="PLAINER WESTERNS">Plainer Westerns</option>
          <option value="BRIGHTER UDAPUSSELLAWAS">Brighter Udapussellawas</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tea Grade</label>
        <select 
          name="Tea_Grade" 
          value={formData.Tea_Grade} 
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2.5 bg-gray-50 focus:ring-emerald-500 focus:border-emerald-500"
        >
          {Object.keys(gradeMapping).map((friendlyName) => (
            <option key={friendlyName} value={friendlyName}>
              {friendlyName}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Month (1-12)</label>
          <input 
            type="number" min="1" max="12" name="Sale_Month" 
            value={formData.Sale_Month} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2.5 bg-gray-50"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Week (1-53)</label>
          <input 
            type="number" min="1" max="53" name="Sale_Week_Of_Year" 
            value={formData.Sale_Week_Of_Year} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2.5 bg-gray-50"
          />
        </div>
      </div>

      <button 
        type="submit" 
        disabled={isLoading}
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition-colors mt-6 disabled:bg-gray-400"
      >
        {isLoading ? "Analyzing Market..." : "Forecast Price"}
      </button>
    </form>
  );
}