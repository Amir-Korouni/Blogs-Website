import * as z from "zod";

export const loginSchema = z.object({
  email: z
    .string("Please enter your email address.")
    .email("Please enter a valid email address."),

  password: z
    .string("Please enter your password.")
    .min(8, "Password must be at least 8 characters long.")
    .max(72),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
