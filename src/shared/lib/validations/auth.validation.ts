import * as z from "zod";

export type signinState = {
  errors?: {
    email?: string[];
    password?: string[];
  };
  message?: string | null;
};

export type signupState = {
  errors?: {
    username?: string[];
    email?: string[];
    password?: string[];
  };
  message?: string | null;
};

const signinSchema = z.object({
  email: z
    .string("Please enter your email address.")
    .email("Please enter a valid email address."),
  password: z
    .string("Please enter your password.")
    .min(8, "Password must be at least 8 characters long.")
    .max(72),
});

export function SigninValidation(
  _prevState: signinState,
  formData: FormData,
): signinState {
  const validated = signinSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
      message: "Invalid fields. Failed to sign in.",
    };
  }

  return {
    errors: {},
    message: null,
  };
}

export const signupSchema = z.object({
  username: z
    .string("Please enter a username.")
    .min(3, "username must be at least 3 characters long.")
    .max(50, "Username must be at most 50 characters long."),
  email: z
    .string("Please enter your email address.")
    .email("Please enter a valid email address.")
    .max(255),
  password: z
    .string("Please enter your password.")
    .min(8, "Password must be at least 8 characters long.")
    .max(255),
});

