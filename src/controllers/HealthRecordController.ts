import { HealthRecordModel, HealthRecordInput, HealthRecord } from "../models/HealthRecordModel";
import { Id } from "../../convex/_generated/dataModel";
import { toast } from "sonner";

export class HealthRecordController {
  static useRecords() {
    return HealthRecordModel.useRecords();
  }

  static useStats(days: number = 30) {
    return HealthRecordModel.useStats(days);
  }

  static async addRecord(addRecordMutation: any, data: HealthRecordInput) {
    try {
      await addRecordMutation(data);
      toast.success("Health record added successfully!");
      return true;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to add record");
      return false;
    }
  }

  static async updateRecord(updateRecordMutation: any, id: Id<"healthRecords">, data: HealthRecordInput) {
    try {
      await updateRecordMutation({ id, ...data });
      toast.success("Record updated successfully!");
      return true;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update record");
      return false;
    }
  }

  static async deleteRecord(deleteRecordMutation: any, id: Id<"healthRecords">) {
    if (!confirm("Are you sure you want to delete this record?")) return false;

    try {
      await deleteRecordMutation({ id });
      toast.success("Record deleted successfully!");
      return true;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to delete record");
      return false;
    }
  }
}
