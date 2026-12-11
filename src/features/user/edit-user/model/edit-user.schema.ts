import z from "zod";

export const editUserSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters.")
    .max(50, "Username must be at most 50 characters."),

  email: z.string().email().max(255, "Email must be at most 255 characters."),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(255, "Password must be at most 255 characters.")
    .or(z.literal("")),
});

export type EditUserInput = z.input<typeof editUserSchema>;
export type EditUserValues = z.output<typeof editUserSchema>;
