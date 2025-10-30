import { useState } from "react";
import { HealthRecordController } from "../controllers/HealthRecordController";
import { HealthRecordModel } from "../models/HealthRecordModel";

export function UploadView() {
  const addRecord = HealthRecordModel.useAddRecord();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    weight: "",
    calories: "",
    steps: "",
    sleepHours: "",
    heartRate: "",
    bloodPressureSystolic: "",
    bloodPressureDiastolic: "",
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const recordData = {
      date: formData.date,
      weight: formData.weight ? parseFloat(formData.weight) : undefined,
      calories: formData.calories ? parseInt(formData.calories) : undefined,
      steps: formData.steps ? parseInt(formData.steps) : undefined,
      sleepHours: formData.sleepHours ? parseFloat(formData.sleepHours) : undefined,
      heartRate: formData.heartRate ? parseInt(formData.heartRate) : undefined,
      bloodPressureSystolic: formData.bloodPressureSystolic ? parseInt(formData.bloodPressureSystolic) : undefined,
      bloodPressureDiastolic: formData.bloodPressureDiastolic ? parseInt(formData.bloodPressureDiastolic) : undefined,
      notes: formData.notes || undefined,
    };

    const success = await HealthRecordController.addRecord(addRecord, recordData);

    if (success) {
      // Reset form
      setFormData({
        date: new Date().toISOString().split('T')[0],
        weight: "",
        calories: "",
        steps: "",
        sleepHours: "",
        heartRate: "",
        bloodPressureSystolic: "",
        bloodPressureDiastolic: "",
        notes: "",
      });
    }

    setIsSubmitting(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Add Health Record</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
              Date *
            </label>
            <input
              type="date"
              id="date"
              value={formData.date}
              onChange={(e) => handleInputChange("date", e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-2">
                Weight (kg)
              </label>
              <input
                type="number"
                id="weight"
                step="0.1"
                min="0"
                value={formData.weight}
                onChange={(e) => handleInputChange("weight", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., 70.5"
              />
            </div>

            <div>
              <label htmlFor="calories" className="block text-sm font-medium text-gray-700 mb-2">
                Calories
              </label>
              <input
                type="number"
                id="calories"
                min="0"
                value={formData.calories}
                onChange={(e) => handleInputChange("calories", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., 2000"
              />
            </div>

            <div>
              <label htmlFor="steps" className="block text-sm font-medium text-gray-700 mb-2">
                Steps
              </label>
              <input
                type="number"
                id="steps"
                min="0"
                value={formData.steps}
                onChange={(e) => handleInputChange("steps", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., 10000"
              />
            </div>

            <div>
              <label htmlFor="sleepHours" className="block text-sm font-medium text-gray-700 mb-2">
                Sleep Hours
              </label>
              <input
                type="number"
                id="sleepHours"
                step="0.1"
                min="0"
                max="24"
                value={formData.sleepHours}
                onChange={(e) => handleInputChange("sleepHours", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., 8.5"
              />
            </div>

            <div>
              <label htmlFor="heartRate" className="block text-sm font-medium text-gray-700 mb-2">
                Heart Rate (bpm)
              </label>
              <input
                type="number"
                id="heartRate"
                min="0"
                value={formData.heartRate}
                onChange={(e) => handleInputChange("heartRate", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., 72"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Blood Pressure
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="0"
                  value={formData.bloodPressureSystolic}
                  onChange={(e) => handleInputChange("bloodPressureSystolic", e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Systolic"
                />
                <span className="self-center text-gray-500">/</span>
                <input
                  type="number"
                  min="0"
                  value={formData.bloodPressureDiastolic}
                  onChange={(e) => handleInputChange("bloodPressureDiastolic", e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Diastolic"
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
              Notes
            </label>
            <textarea
              id="notes"
              rows={3}
              value={formData.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Any additional notes about your health today..."
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? "Adding..." : "Add Record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
