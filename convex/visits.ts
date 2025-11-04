import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const createVisit = mutation({
  args: {
    visitId: v.string(),
    patientId: v.string(),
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
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    return await ctx.db.insert("visits", {
      ...args,
      ashaWorkerId: userId,
      isSynced: true,
    });
  },
});

export const getVisitsByPatient = query({
  args: { patientId: v.string() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const visits = await ctx.db
      .query("visits")
      .withIndex("by_patient", (q) => q.eq("patientId", args.patientId))
      .order("desc")
      .collect();

    return visits;
  },
});

export const getRecentVisits = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const visits = await ctx.db
      .query("visits")
      .withIndex("by_asha_worker", (q) => q.eq("ashaWorkerId", userId))
      .order("desc")
      .take(args.limit || 20);

    // Get patient details for each visit
    const visitsWithPatients = await Promise.all(
      visits.map(async (visit) => {
        const patient = await ctx.db
          .query("patients")
          .withIndex("by_patient_id", (q) => q.eq("patientId", visit.patientId))
          .first();
        return { ...visit, patient };
      })
    );

    return visitsWithPatients;
  },
});

export const updateVisit = mutation({
  args: {
    visitId: v.string(),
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
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const visit = await ctx.db
      .query("visits")
      .filter((q) => q.eq(q.field("visitId"), args.visitId))
      .first();

    if (!visit) {
      throw new Error("Visit not found");
    }

    if (visit.ashaWorkerId !== userId) {
      throw new Error("Not authorized to update this visit");
    }

    const { visitId, ...updateData } = args;
    
    await ctx.db.patch(visit._id, updateData);

    return visit._id;
  },
});

export const getVisitStats = query({
  args: {
    startDate: v.optional(v.number()),
    endDate: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    let query = ctx.db
      .query("visits")
      .withIndex("by_asha_worker", (q) => q.eq("ashaWorkerId", userId));

    if (args.startDate && args.endDate) {
      query = query.filter((q) => 
        q.and(
          q.gte(q.field("visitDate"), args.startDate!),
          q.lte(q.field("visitDate"), args.endDate!)
        )
      );
    }

    const visits = await query.collect();

    const stats = {
      totalVisits: visits.length,
      visitTypes: {} as Record<string, number>,
      referrals: visits.filter(v => v.referral).length,
      followUps: visits.filter(v => v.followUpDate).length,
    };

    visits.forEach(visit => {
      stats.visitTypes[visit.visitType] = (stats.visitTypes[visit.visitType] || 0) + 1;
    });

    return stats;
  },
});
