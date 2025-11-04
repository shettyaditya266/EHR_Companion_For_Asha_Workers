import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const createSchedule = mutation({
  args: {
    scheduleId: v.string(),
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
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    return await ctx.db.insert("schedules", {
      ...args,
      ashaWorkerId: userId,
      status: "scheduled",
      reminderSent: false,
      isSynced: true,
    });
  },
});

export const getSchedules = query({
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
      .query("schedules")
      .withIndex("by_asha_worker", (q) => q.eq("ashaWorkerId", userId));

    if (args.startDate && args.endDate) {
      query = query.filter((q) => 
        q.and(
          q.gte(q.field("scheduledDate"), args.startDate!),
          q.lte(q.field("scheduledDate"), args.endDate!)
        )
      );
    }

    const schedules = await query.order("asc").collect();

    // Get patient details for patient visits
    const schedulesWithPatients = await Promise.all(
      schedules.map(async (schedule) => {
        if (schedule.patientId) {
          const patient = await ctx.db
            .query("patients")
            .withIndex("by_patient_id", (q) => q.eq("patientId", schedule.patientId!))
            .first();
          return { ...schedule, patient };
        }
        return schedule;
      })
    );

    return schedulesWithPatients;
  },
});

export const getTodaySchedules = query({
  args: {},
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const schedules = await ctx.db
      .query("schedules")
      .withIndex("by_asha_worker", (q) => q.eq("ashaWorkerId", userId))
      .filter((q) => 
        q.and(
          q.gte(q.field("scheduledDate"), today.getTime()),
          q.lt(q.field("scheduledDate"), tomorrow.getTime())
        )
      )
      .order("asc")
      .collect();

    // Get patient details for patient visits
    const schedulesWithPatients = await Promise.all(
      schedules.map(async (schedule) => {
        if (schedule.patientId) {
          const patient = await ctx.db
            .query("patients")
            .withIndex("by_patient_id", (q) => q.eq("patientId", schedule.patientId!))
            .first();
          return { ...schedule, patient };
        }
        return schedule;
      })
    );

    return schedulesWithPatients;
  },
});

export const updateScheduleStatus = mutation({
  args: {
    scheduleId: v.string(),
    status: v.union(
      v.literal("scheduled"),
      v.literal("completed"),
      v.literal("cancelled"),
      v.literal("rescheduled")
    ),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const schedule = await ctx.db
      .query("schedules")
      .filter((q) => q.eq(q.field("scheduleId"), args.scheduleId))
      .first();

    if (!schedule) {
      throw new Error("Schedule not found");
    }

    if (schedule.ashaWorkerId !== userId) {
      throw new Error("Not authorized to update this schedule");
    }

    await ctx.db.patch(schedule._id, {
      status: args.status,
    });

    return schedule._id;
  },
});

export const rescheduleAppointment = mutation({
  args: {
    scheduleId: v.string(),
    newDate: v.number(),
    newTime: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const schedule = await ctx.db
      .query("schedules")
      .filter((q) => q.eq(q.field("scheduleId"), args.scheduleId))
      .first();

    if (!schedule) {
      throw new Error("Schedule not found");
    }

    if (schedule.ashaWorkerId !== userId) {
      throw new Error("Not authorized to update this schedule");
    }

    await ctx.db.patch(schedule._id, {
      scheduledDate: args.newDate,
      scheduledTime: args.newTime,
      status: "rescheduled",
      reminderSent: false,
    });

    return schedule._id;
  },
});
