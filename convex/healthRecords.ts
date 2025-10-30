import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Add a new health record
export const addRecord = mutation({
  args: {
    date: v.string(),
    weight: v.optional(v.number()),
    calories: v.optional(v.number()),
    steps: v.optional(v.number()),
    sleepHours: v.optional(v.number()),
    heartRate: v.optional(v.number()),
    bloodPressureSystolic: v.optional(v.number()),
    bloodPressureDiastolic: v.optional(v.number()),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    // Check if record already exists for this date
    const existingRecord = await ctx.db
      .query("healthRecords")
      .withIndex("by_user_and_date", (q) => 
        q.eq("userId", userId).eq("date", args.date)
      )
      .unique();

    if (existingRecord) {
      throw new Error("Health record already exists for this date");
    }

    return await ctx.db.insert("healthRecords", {
      userId,
      ...args,
    });
  },
});

// Get all records for the authenticated user
export const getRecords = query({
  args: {
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    let query = ctx.db
      .query("healthRecords")
      .withIndex("by_user", (q) => q.eq("userId", userId));

    const records = await query.collect();

    // Filter by date range if provided
    if (args.startDate || args.endDate) {
      return records.filter((record) => {
        const recordDate = new Date(record.date);
        const start = args.startDate ? new Date(args.startDate) : new Date(0);
        const end = args.endDate ? new Date(args.endDate) : new Date();
        return recordDate >= start && recordDate <= end;
      });
    }

    return records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  },
});

// Update a health record
export const updateRecord = mutation({
  args: {
    id: v.id("healthRecords"),
    date: v.optional(v.string()),
    weight: v.optional(v.number()),
    calories: v.optional(v.number()),
    steps: v.optional(v.number()),
    sleepHours: v.optional(v.number()),
    heartRate: v.optional(v.number()),
    bloodPressureSystolic: v.optional(v.number()),
    bloodPressureDiastolic: v.optional(v.number()),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const { id, ...updates } = args;
    const record = await ctx.db.get(id);
    
    if (!record) {
      throw new Error("Record not found");
    }

    if (record.userId !== userId) {
      throw new Error("Not authorized to update this record");
    }

    // If date is being updated, check for conflicts
    if (updates.date && updates.date !== record.date) {
      const existingRecord = await ctx.db
        .query("healthRecords")
        .withIndex("by_user_and_date", (q) => 
          q.eq("userId", userId).eq("date", updates.date!)
        )
        .unique();

      if (existingRecord && existingRecord._id !== id) {
        throw new Error("Health record already exists for this date");
      }
    }

    return await ctx.db.patch(id, updates);
  },
});

// Delete a health record
export const deleteRecord = mutation({
  args: {
    id: v.id("healthRecords"),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const record = await ctx.db.get(args.id);
    
    if (!record) {
      throw new Error("Record not found");
    }

    if (record.userId !== userId) {
      throw new Error("Not authorized to delete this record");
    }

    return await ctx.db.delete(args.id);
  },
});

// Get summary statistics
export const getStats = query({
  args: {
    days: v.optional(v.number()), // Number of days to look back
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const days = args.days || 30;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const records = await ctx.db
      .query("healthRecords")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    const recentRecords = records.filter(
      (record) => new Date(record.date) >= startDate
    );

    const stats = {
      totalRecords: recentRecords.length,
      avgWeight: 0,
      avgCalories: 0,
      avgSteps: 0,
      avgSleepHours: 0,
      avgHeartRate: 0,
    };

    if (recentRecords.length === 0) {
      return stats;
    }

    const sums = recentRecords.reduce(
      (acc, record) => ({
        weight: acc.weight + (record.weight || 0),
        calories: acc.calories + (record.calories || 0),
        steps: acc.steps + (record.steps || 0),
        sleepHours: acc.sleepHours + (record.sleepHours || 0),
        heartRate: acc.heartRate + (record.heartRate || 0),
        weightCount: acc.weightCount + (record.weight ? 1 : 0),
        caloriesCount: acc.caloriesCount + (record.calories ? 1 : 0),
        stepsCount: acc.stepsCount + (record.steps ? 1 : 0),
        sleepCount: acc.sleepCount + (record.sleepHours ? 1 : 0),
        heartRateCount: acc.heartRateCount + (record.heartRate ? 1 : 0),
      }),
      {
        weight: 0,
        calories: 0,
        steps: 0,
        sleepHours: 0,
        heartRate: 0,
        weightCount: 0,
        caloriesCount: 0,
        stepsCount: 0,
        sleepCount: 0,
        heartRateCount: 0,
      }
    );

    return {
      totalRecords: recentRecords.length,
      avgWeight: sums.weightCount > 0 ? Math.round((sums.weight / sums.weightCount) * 10) / 10 : 0,
      avgCalories: sums.caloriesCount > 0 ? Math.round(sums.calories / sums.caloriesCount) : 0,
      avgSteps: sums.stepsCount > 0 ? Math.round(sums.steps / sums.stepsCount) : 0,
      avgSleepHours: sums.sleepCount > 0 ? Math.round((sums.sleepHours / sums.sleepCount) * 10) / 10 : 0,
      avgHeartRate: sums.heartRateCount > 0 ? Math.round(sums.heartRate / sums.heartRateCount) : 0,
    };
  },
});
