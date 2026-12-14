import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    createdAt: v.number(),
  }),

  profiles: defineTable({
    userId: v.id("users"),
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
    photos: v.array(v.id("_storage")),
    privacy: v.optional(v.object({
      showInstitution: v.boolean(),
      showLocality: v.boolean(),
    })),
    preferences: v.optional(v.object({
      minAge: v.number(),
      maxAge: v.number(),
      municipalities: v.array(v.string()),
      genders: v.array(v.string()),
      interests: v.array(v.string()),
    })),
    active: v.boolean(),
  })
    .index("by_user", ["userId"])
    .index("by_municipality", ["municipality"]),

  likes: defineTable({
    fromUserId: v.id("users"),
    toUserId: v.id("users"),
  }).index("by_pair", ["fromUserId", "toUserId"]),

  matches: defineTable({
    users: v.array(v.id("users")),
  }).index("by_users", ["users"]),

  conversations: defineTable({
    matchId: v.id("matches"),
    users: v.array(v.id("users")),
    lastMessageAt: v.optional(v.number()),
  }).index("by_users", ["users"]),

  messages: defineTable({
    conversationId: v.id("conversations"),
    senderId: v.id("users"),
    body: v.string(),
    imageId: v.optional(v.id("_storage")),
    readBy: v.array(v.id("users")),
  }).index("by_conversation", ["conversationId"]),

  blocks: defineTable({
    blockerId: v.id("users"),
    blockedId: v.id("users"),
  }).index("by_blocker", ["blockerId"]),

  reports: defineTable({
    reporterId: v.id("users"),
    reportedId: v.id("users"),
    reason: v.string(),
    status: v.string(),
  }).index("by_status", ["status"]),

  notifications: defineTable({
    userId: v.id("users"),
    type: v.string(),
    text: v.string(),
    read: v.boolean(),
  }).index("by_user", ["userId"]),
});
