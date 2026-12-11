import * as z from "zod";

export const updateCategorySchema = z.object({
  name: z
    .string()
    .min(5, "Category name must be at least 5 characters.")
    .max(32, "Category name must be at most 32 characters."),
});

export type UpdateCategoryValues = z.infer<typeof updateCategorySchema>;
