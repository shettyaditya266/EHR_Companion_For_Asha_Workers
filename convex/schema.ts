import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  // User profiles with role-based access
  userProfiles: defineTable({
    userId: v.id("users"),
    role: v.union(v.literal("asha"), v.literal("phc_staff"), v.literal("admin")),
    name: v.string(),
    phoneNumber: v.string(),
    area: v.string(),
    language: v.string(),
    isActive: v.boolean(),
  }).index("by_user", ["userId"]),

  // Patient records
  patients: defineTable({
    patientId: v.string(), // Unique patient identifier
    name: v.string(),
    age: v.number(),
    gender: v.union(v.literal("male"), v.literal("female"), v.literal("other")),
    phoneNumber: v.optional(v.string()),
    address: v.string(),
    village: v.string(),
    emergencyContact: v.optional(v.string()),
    bloodGroup: v.optional(v.string()),
    allergies: v.optional(v.array(v.string())),
    chronicConditions: v.optional(v.array(v.string())),
    createdBy: v.id("users"),
    lastUpdated: v.number(),
    isActive: v.boolean(),
  }).index("by_patient_id", ["patientId"])
    .index("by_village", ["village"])
    .index("by_created_by", ["createdBy"]),

  // Visit records
  visits: defineTable({
    visitId: v.string(),
    patientId: v.string(),
    ashaWorkerId: v.id("users"),
    visitDate: v.number(),
    visitType: v.union(
      v.literal("routine_checkup"),
      v.literal("follow_up"),
      v.literal("emergency"),
      v.literal("vaccination"),
      v.literal("antenatal"),
      v.literal("postnatal")
    ),
    symptoms: v.optional(v.array(v.string())),
    vitals: v.optional(v.object({
      temperature: v.optional(v.number()),
      bloodPressure: v.optional(v.string()),
      pulse: v.optional(v.number()),
      weight: v.optional(v.number()),
      height: v.optional(v.number()),
    })),
    diagnosis: v.optional(v.string()),
    treatment: v.optional(v.string()),
    medications: v.optional(v.array(v.object({
      name: v.string(),
      dosage: v.string(),
      frequency: v.string(),
      duration: v.string(),
    }))),
    referral: v.optional(v.object({
      facility: v.string(),
      reason: v.string(),
      urgency: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
    })),
    followUpDate: v.optional(v.number()),
    notes: v.optional(v.string()),
    isSynced: v.boolean(),
  }).index("by_patient", ["patientId"])
    .index("by_asha_worker", ["ashaWorkerId"])
    .index("by_visit_date", ["visitDate"]),

  // Schedules and appointments
  schedules: defineTable({
    scheduleId: v.string(),
    ashaWorkerId: v.id("users"),
    patientId: v.optional(v.string()),
    scheduledDate: v.number(),
    scheduledTime: v.string(),
    type: v.union(
      v.literal("patient_visit"),
      v.literal("vaccination_drive"),
      v.literal("health_camp"),
      v.literal("training"),
      v.literal("meeting")
    ),
    title: v.string(),
    description: v.optional(v.string()),
    location: v.string(),
    status: v.union(
      v.literal("scheduled"),
      v.literal("completed"),
      v.literal("cancelled"),
      v.literal("rescheduled")
    ),
    reminderSent: v.boolean(),
    isSynced: v.boolean(),
  }).index("by_asha_worker", ["ashaWorkerId"])
    .index("by_date", ["scheduledDate"])
    .index("by_patient", ["patientId"]),

  // Sync queue for offline operations
  syncQueue: defineTable({
    userId: v.id("users"),
    operation: v.union(v.literal("create"), v.literal("update"), v.literal("delete")),
    entityType: v.union(v.literal("patient"), v.literal("visit"), v.literal("schedule")),
    entityId: v.string(),
    data: v.any(),
    timestamp: v.number(),
    retryCount: v.number(),
    status: v.union(v.literal("pending"), v.literal("synced"), v.literal("failed")),
  }).index("by_user", ["userId"])
    .index("by_status", ["status"]),

  // Password reset tokens
  passwordResetTokens: defineTable({
    email: v.string(),
    token: v.string(),
    expiresAt: v.number(),
    used: v.boolean(),
  }).index("by_token", ["token"])
    .index("by_email", ["email"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
