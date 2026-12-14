import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: { conversationId: v.id("conversations") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    const conversation = await ctx.db.get(args.conversationId);
    if (!conversation?.users.includes(userId)) throw new Error("Sin autorización");
    return await ctx.db
      .query("messages")
      .withIndex("by_conversation", (q) => q.eq("conversationId", args.conversationId))
      .order("asc")
      .take(100);
  },
});

export const send = mutation({
  args: { conversationId: v.id("conversations"), body: v.string() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("No autorizado");
    if (!args.body.trim()) throw new Error("El mensaje no puede estar vacío");
    if (args.body.length > 2000) throw new Error("Mensaje demasiado largo");

    const conversation = await ctx.db.get(args.conversationId);
    if (!conversation?.users.includes(userId)) throw new Error("Sin autorización");
    const match = await ctx.db.get(conversation.matchId);
    if (!match?.users.includes(userId)) throw new Error("Solo puedes escribir entre matches");

    await ctx.db.insert("messages", {
      conversationId: args.conversationId,
      senderId: userId,
      body: args.body.trim(),
      readBy: [userId],
    });
    await ctx.db.patch(conversation._id, { lastMessageAt: Date.now() });
  },
});
