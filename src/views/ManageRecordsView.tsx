import { useState } from "react";
import { HealthRecordController } from "../controllers/HealthRecordController";
import { HealthRecordModel, HealthRecord } from "../models/HealthRecordModel";
import { Id } from "../../convex/_generated/dataModel";

export function ManageRecordsView() {
  const records = HealthRecordController.useRecords();
  const updateRecord = HealthRecordModel.useUpdateRecord();
  const deleteRecord = HealthRecordModel.useDeleteRecord();
  
  const [editingId, setEditingId] = useState<Id<"healthRecords"> | null>(null);
  const [editForm, setEditForm] = useState<any>({});

  if (records === undefined) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const handleEdit = (record: any) => {
    setEditingId(record._id);
    setEditForm({
      date: record.date,
      weight: record.weight?.toString() || "",
      calories: record.calories?.toString() || "",
      steps: record.steps?.toString() || "",
      sleepHours: record.sleepHours?.toString() || "",
      heartRate: record.heartRate?.toString() || "",
      bloodPressureSystolic: record.bloodPressureSystolic?.toString() || "",
      bloodPressureDiastolic: record.bloodPressureDiastolic?.toString() || "",
      notes: record.notes || "",
    });
  };

  const handleSave = async () => {
    if (!editingId) return;

    const updateData = {
      date: editForm.date,
      weight: editForm.weight ? parseFloat(editForm.weight) : undefined,
      calories: editForm.calories ? parseInt(editForm.calories) : undefined,
      steps: editForm.steps ? parseInt(editForm.steps) : undefined,
      sleepHours: editForm.sleepHours ? parseFloat(editForm.sleepHours) : undefined,
      heartRate: editForm.heartRate ? parseInt(editForm.heartRate) : undefined,
      bloodPressureSystolic: editForm.bloodPressureSystolic ? parseInt(editForm.bloodPressureSystolic) : undefined,
      bloodPressureDiastolic: editForm.bloodPressureDiastolic ? parseInt(editForm.bloodPressureDiastolic) : undefined,
      notes: editForm.notes || undefined,
    };

    const success = await HealthRecordController.updateRecord(updateRecord, editingId, updateData);

    if (success) {
      setEditingId(null);
      setEditForm({});
    }
  };

  const handleDelete = async (id: Id<"healthRecords">) => {
    await HealthRecordController.deleteRecord(deleteRecord, id);
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({});
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Manage Health Records</h2>
      
      {records.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">📋</div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">No health records found</h3>
          <p className="text-gray-600">Add some health records to manage them here.</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Weight (kg)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Calories
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Steps
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sleep (h)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Heart Rate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {records.map((record) => (
                  <tr key={record._id} className="hover:bg-gray-50">
                    {editingId === record._id ? (
                      <>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="date"
                            value={editForm.date}
                            onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="number"
                            step="0.1"
                            value={editForm.weight}
                            onChange={(e) => setEditForm({ ...editForm, weight: e.target.value })}
                            className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                            placeholder="kg"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="number"
                            value={editForm.calories}
                            onChange={(e) => setEditForm({ ...editForm, calories: e.target.value })}
                            className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                            placeholder="cal"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="number"
                            value={editForm.steps}
                            onChange={(e) => setEditForm({ ...editForm, steps: e.target.value })}
                            className="w-24 px-2 py-1 border border-gray-300 rounded text-sm"
                            placeholder="steps"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="number"
                            step="0.1"
                            value={editForm.sleepHours}
                            onChange={(e) => setEditForm({ ...editForm, sleepHours: e.target.value })}
                            className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                            placeholder="h"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="number"
                            value={editForm.heartRate}
                            onChange={(e) => setEditForm({ ...editForm, heartRate: e.target.value })}
                            className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                            placeholder="bpm"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            <button
                              onClick={handleSave}
                              className="text-green-600 hover:text-green-900"
                            >
                              Save
                            </button>
                            <button
                              onClick={handleCancel}
                              className="text-gray-600 hover:text-gray-900"
                            >
                              Cancel
                            </button>
                          </div>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(record.date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {record.weight || "-"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {record.calories || "-"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {record.steps?.toLocaleString() || "-"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {record.sleepHours || "-"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {record.heartRate || "-"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEdit(record)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(record._id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
