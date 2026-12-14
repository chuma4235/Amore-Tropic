import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const getMine = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    return await ctx.db
      .query("profiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();
  },
});

export const save = mutation({
  args: {
    name: v.string(),
    birthDate: v.string(),
    gender: v.string(),
    seeking: v.array(v.string()),
    municipality: v.string(),
    locality: v.string(),
    institution: v.optional(v.string()),
    faculty: v.optional(v.string()),
    career: v.optional(v.string()),
    academicYear: v.optional(v.string()),
    activity: v.optional(v.string()),
    interests: v.array(v.string()),
    bio: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("No autorizado");

    const birth = new Date(`${args.birthDate}T00:00:00`);
    if (Number.isNaN(birth.getTime())) throw new Error("Fecha inválida");
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    if (
      today.getMonth() < birth.getMonth() ||
      (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())
    ) age -= 1;
    if (age < 18) throw new Error("Debes tener al menos 18 años");
    if (args.bio.length > 500) throw new Error("La biografía excede el límite");

    const existing = await ctx.db
      .query("profiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    const values = { ...args, userId, photos: existing?.photos ?? [], active: true };
    if (existing) {
      await ctx.db.patch(existing._id, values);
      return existing._id;
    }
    return await ctx.db.insert("profiles", values);
  },
});

export const discover = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    const blockedByMe = await ctx.db
      .query("blocks")
      .withIndex("by_blocker", (q) => q.eq("blockerId", userId))
      .collect();
    const blockedIds = new Set(blockedByMe.map((item) => item.blockedId));
    const liked = await ctx.db
      .query("likes")
      .withIndex("by_pair", (q) => q.eq("fromUserId", userId))
      .collect();
    const likedIds = new Set(liked.map((item) => item.toUserId));

    const profiles = await ctx.db.query("profiles").collect();
    return profiles
      .filter((profile) => profile.userId !== userId)
      .filter((profile) => profile.active)
      .filter((profile) => !blockedIds.has(profile.userId))
      .filter((profile) => !likedIds.has(profile.userId))
      .slice(0, 20);
  },
});
