import { z } from "zod";

export const updatePostSchema = z.object({
  title: z.string().min(5).max(200),

  content: z.string().min(1),

  excerpt: z.string().min(5),

  status: z.enum(["draft", "published"]),

  categoryId: z.coerce.number().int().positive(),

  tagIds: z.array(z.number().int().positive()),

  coverMediaId: z.number().int().positive().optional(),
});

export type UpdatePostInput = z.input<typeof updatePostSchema>;

export type UpdatePostValues = z.output<typeof updatePostSchema>;
