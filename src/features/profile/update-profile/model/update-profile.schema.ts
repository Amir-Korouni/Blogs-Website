import * as z from "zod";

export const editProfileSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters.")
    .max(50, "Username must be at most 50 characters."),

  email: z
    .string()
    .email("Please enter a valid email address.")
    .max(255, "Email must be at most 255 characters."),
});

export type EditProfileValues = z.infer<typeof editProfileSchema>;
