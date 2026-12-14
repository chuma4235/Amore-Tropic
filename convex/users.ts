import { internalMutation } from "./_generated/server";
import { v } from "convex/values";

export const createEmailPasswordUser = internalMutation({
  args: {
    method: v.object({
      name: v.literal("emailPassword"),
      profile: v.object({}),
    }),
  },
  handler: async (ctx) =>
    await ctx.db.insert("users", {
      name: "",
      createdAt: Date.now(),
    }),
});
