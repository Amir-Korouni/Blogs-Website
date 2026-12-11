import * as z from "zod";

export const createTagSchema = z.object({
  tag: z
    .string()
    .min(5, "Tag name must be at least 5 characters.")
    .max(32, "Tag name must be at most 32 characters."),
});

export type CreateTagValues = z.infer<typeof createTagSchema>;
