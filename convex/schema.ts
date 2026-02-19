import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  memories: defineTable({
    title: v.string(),
    content: v.string(),
    sourcePath: v.string(),
    createdAt: v.number(), // timestamp (ms)
    tags: v.array(v.string()),
  }).index("by_createdAt", ["createdAt"]),

  agents: defineTable({
    name: v.string(),
    role: v.string(),
    description: v.string(),
    status: v.string(), // "active" | "idle" | "offline"
    kind: v.string(), // "primary" | "subagent"
  }).index("by_status", ["status"]),
});
