import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  healthRecords: defineTable({
    userId: v.id("users"),
    date: v.string(), // ISO date string
    weight: v.optional(v.number()),
    calories: v.optional(v.number()),
    steps: v.optional(v.number()),
    sleepHours: v.optional(v.number()),
    heartRate: v.optional(v.number()),
    bloodPressureSystolic: v.optional(v.number()),
    bloodPressureDiastolic: v.optional(v.number()),
    notes: v.optional(v.string()),
  })
    .index("by_user", ["userId"])
    .index("by_user_and_date", ["userId", "date"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
