import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const like = mutation({
  args: { toUserId: v.id("users") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("No autorizado");
    if (userId === args.toUserId) throw new Error("No puedes darte like a ti mismo");

    const existing = await ctx.db
      .query("likes")
      .withIndex("by_pair", (q) => q.eq("fromUserId", userId).eq("toUserId", args.toUserId))
      .unique();
    if (existing) return null;

    await ctx.db.insert("likes", { fromUserId: userId, toUserId: args.toUserId });
    const mutual = await ctx.db
      .query("likes")
      .withIndex("by_pair", (q) => q.eq("fromUserId", args.toUserId).eq("toUserId", userId))
      .unique();
    if (!mutual) return null;

    const users = [userId, args.toUserId];
    const matchId = await ctx.db.insert("matches", { users });
    await ctx.db.insert("conversations", { matchId, users, lastMessageAt: Date.now() });
    await ctx.db.insert("notifications", { userId, type: "match", text: "Tenéis un nuevo match.", read: false });
    await ctx.db.insert("notifications", { userId: args.toUserId, type: "match", text: "Tenéis un nuevo match.", read: false });
    return matchId;
  },
});

export const pass = mutation({
  args: { toUserId: v.id("users") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("No autorizado");
    await ctx.db.insert("likes", { fromUserId: userId, toUserId: args.toUserId });
  },
});

export const matches = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    const matches = await ctx.db.query("matches").collect();
    return matches.filter((match) => match.users.includes(userId));
  },
});
