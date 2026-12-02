import z from "zod";

export const createPostSchema = z.object({
  title: z.string().min(5).max(200),
  content: z.string().optional(),
  excerpt: z.string().min(5),
  status: z.enum(["published", "draft"]).default("draft"),
  categoryId: z.number().int().positive(),
  tagIds: z.array(z.number()).default([]),
  coverMediaId: z.number().int().positive(),
});

export default createPostSchema;
