import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const upsertMemory = mutation({
  args: {
    title: v.string(),
    content: v.string(),
    sourcePath: v.string(),
    createdAt: v.number(),
    tags: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    // For now, just insert; later we can de-duplicate by sourcePath + title
    return await ctx.db.insert("memories", args);
  },
});

export const listMemories = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("memories")
      .withIndex("by_createdAt")
      .order("desc")
      .collect();
  },
});
