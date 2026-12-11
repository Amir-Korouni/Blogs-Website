import * as z from "zod";

export const signupSchema = z
  .object({
    username: z
      .string("Please enter a username.")
      .min(3, "Username must be at least 3 characters long.")
      .max(50, "Username must be at most 50 characters long."),

    email: z
      .string("Please enter your email address.")
      .email("Please enter a valid email address.")
      .max(255),

    password: z
      .string("Please enter your password.")
      .min(8, "Password must be at least 8 characters long.")
      .max(255),

    confirmPassword: z.string("Please confirm your password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type SignupFormValues = z.infer<typeof signupSchema>;
