import * as z from "zod";

export const createCategorySchema = z.object({
  name: z
    .string()
    .min(5, "Category name must be at least 5 characters.")
    .max(32, "Category name must be at most 32 characters."),
});

export type CreateCategoryValues = z.infer<typeof createCategorySchema>;
