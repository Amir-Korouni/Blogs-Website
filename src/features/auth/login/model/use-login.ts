"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

import { loginSchema } from "./login.schema";
import type { LoginState } from "./login.type";

import { notificationManager } from "@/shared/lib/notifications/notifications";
import { ApiError } from "@/shared/lib/error/api.error";

const initialState: LoginState = {
  errors: {},
  message: null,
};

export function useLogin() {
  const router = useRouter();

  const loginAction = async (
    _prevState: LoginState,
    formData: FormData,
  ): Promise<LoginState> => {
    const validation = loginSchema.safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!validation.success) {
      return {
        errors: validation.error.flatten().fieldErrors,
        message: "Invalid fields. Failed to sign in.",
      };
    }

    try {
      const response = await signIn("credentials", {
        email: validation.data.email,
        password: validation.data.password,
        redirect: false,
      });

      if (!response || response.error) {
        notificationManager.error("Login Error", "Invalid email or password.");

        return {
          errors: {},
          message: "Authentication failed.",
        };
      }

      notificationManager.success("Login Successful", "Welcome back!");

      router.replace("/");

      return {
        errors: {},
        message: null,
      };
    } catch (error) {
      const appError = new ApiError(
        error instanceof Error ? error : new Error(String(error)),
      );

      notificationManager.error("Login Error", appError.displayMessage);

      return {
        errors: {},
        message: appError.displayMessage,
      };
    }
  };

  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState,
  );

  return {
    state,
    formAction,
    isPending,
  };
}
