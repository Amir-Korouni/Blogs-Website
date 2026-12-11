"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";

import { authControllerRegister } from "@/shared/api/generated";
import { ApiError } from "@/shared/lib/error/api.error";
import { notificationManager } from "@/shared/lib/notifications/notifications";

import { signupSchema } from "./signup.schema";
import type { SignupState } from "./signup.types";

const initialState: SignupState = {
  errors: {},
  message: null,
};

export function useSignup() {
  const router = useRouter();

  const signupAction = async (
    _prevState: SignupState,
    formData: FormData,
  ): Promise<SignupState> => {
    const validation = signupSchema.safeParse({
      username: formData.get("username"),
      email: formData.get("email"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
    });

    if (!validation.success) {
      return {
        errors: validation.error.flatten().fieldErrors,
        message: "Please correct the errors below.",
      };
    }

    try {
      const { username, email, password } = validation.data;

      await authControllerRegister({
        username,
        email,
        password,
      });

      notificationManager.success(
        "Registration Successful",
        "Welcome to our website!",
      );

      router.replace("/signin");

      return {
        errors: {},
        message: null,
      };
    } catch (error) {
      const appError = new ApiError(
        error instanceof Error ? error : new Error(String(error)),
      );

      notificationManager.error(appError.name, appError.displayMessage);

      return {
        errors: {},
        message: appError.displayMessage,
      };
    }
  };

  const [state, formAction, isPending] = useActionState(
    signupAction,
    initialState,
  );

  return {
    state,
    formAction,
    isPending,
  };
}
