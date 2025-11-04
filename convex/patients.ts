import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const createPatient = mutation({
  args: {
    patientId: v.string(),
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
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    return await ctx.db.insert("patients", {
      ...args,
      createdBy: userId,
      lastUpdated: Date.now(),
      isActive: true,
    });
  },
});

export const getPatients = query({
  args: {
    village: v.optional(v.string()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    let patients;
    
    if (args.village) {
      patients = await ctx.db
        .query("patients")
        .withIndex("by_village", (q) => q.eq("village", args.village!))
        .filter((q) => q.eq(q.field("isActive"), true))
        .order("desc")
        .take(args.limit || 50);
    } else {
      patients = await ctx.db
        .query("patients")
        .filter((q) => q.eq(q.field("isActive"), true))
        .order("desc")
        .take(args.limit || 50);
    }

    return patients;
  },
});

export const getPatientById = query({
  args: { patientId: v.string() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const patient = await ctx.db
      .query("patients")
      .withIndex("by_patient_id", (q) => q.eq("patientId", args.patientId))
      .first();

    return patient;
  },
});

export const updatePatient = mutation({
  args: {
    patientId: v.string(),
    name: v.optional(v.string()),
    age: v.optional(v.number()),
    phoneNumber: v.optional(v.string()),
    address: v.optional(v.string()),
    village: v.optional(v.string()),
    emergencyContact: v.optional(v.string()),
    bloodGroup: v.optional(v.string()),
    allergies: v.optional(v.array(v.string())),
    chronicConditions: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const patient = await ctx.db
      .query("patients")
      .withIndex("by_patient_id", (q) => q.eq("patientId", args.patientId))
      .first();

    if (!patient) {
      throw new Error("Patient not found");
    }

    const { patientId, ...updateData } = args;
    
    await ctx.db.patch(patient._id, {
      ...updateData,
      lastUpdated: Date.now(),
    });

    return patient._id;
  },
});

export const searchPatients = query({
  args: {
    searchTerm: v.string(),
    village: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    let patients;
    
    if (args.village) {
      patients = await ctx.db
        .query("patients")
        .withIndex("by_village", (q) => q.eq("village", args.village!))
        .filter((q) => q.eq(q.field("isActive"), true))
        .collect();
    } else {
      patients = await ctx.db
        .query("patients")
        .filter((q) => q.eq(q.field("isActive"), true))
        .collect();
    }

    // Client-side filtering for search
    const searchTerm = args.searchTerm.toLowerCase();
    return patients.filter(patient => 
      patient.name.toLowerCase().includes(searchTerm) ||
      patient.patientId.toLowerCase().includes(searchTerm) ||
      (patient.phoneNumber && patient.phoneNumber.includes(searchTerm))
    );
  },
});
