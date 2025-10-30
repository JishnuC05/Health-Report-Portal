import { api } from "../../convex/_generated/api";
import { useQuery, useMutation } from "convex/react";
import { Id } from "../../convex/_generated/dataModel";

export interface HealthRecord {
  _id: Id<"healthRecords">;
  date: string;
  weight?: number;
  calories?: number;
  steps?: number;
  sleepHours?: number;
  heartRate?: number;
  bloodPressureSystolic?: number;
  bloodPressureDiastolic?: number;
  notes?: string;
}

export interface HealthRecordStats {
  totalRecords: number;
  avgWeight: number;
  avgCalories: number;
  avgSteps: number;
  avgSleepHours: number;
}

export interface HealthRecordInput {
  date: string;
  weight?: number;
  calories?: number;
  steps?: number;
  sleepHours?: number;
  heartRate?: number;
  bloodPressureSystolic?: number;
  bloodPressureDiastolic?: number;
  notes?: string;
}

export class HealthRecordModel {
  static useRecords() {
    return useQuery(api.healthRecords.getRecords, {});
  }

  static useStats(days: number = 30) {
    return useQuery(api.healthRecords.getStats, { days });
  }

  static useAddRecord() {
    return useMutation(api.healthRecords.addRecord);
  }

  static useUpdateRecord() {
    return useMutation(api.healthRecords.updateRecord);
  }

  static useDeleteRecord() {
    return useMutation(api.healthRecords.deleteRecord);
  }
}
