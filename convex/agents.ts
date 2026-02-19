import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const upsertAgent = mutation({
  args: {
    name: v.string(),
    role: v.string(),
    description: v.string(),
    status: v.string(),
    kind: v.string(),
  },
  handler: async (ctx, args) => {
    const all = await ctx.db.query("agents").collect();
    const found = all.find((a) => a.name === args.name);
    if (found) {
      await ctx.db.patch(found._id, args);
      return found._id;
    }
    return await ctx.db.insert("agents", args);
  },
});

export const listAgents = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("agents").collect();
  },
});
