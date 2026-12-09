"use client";
import { cn } from "cn";

import { Button } from "@/shared/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import Link from "next/link";
import ThemeToggle from "../../shared/ui/ThemeToggle";
import {
  signinState,
  SigninValidation,
} from "@/shared/lib/validations/auth.validation";
import { useActionState, useState } from "react";
import { signInUp } from "@/shared/config/navigation.config";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { ApiError } from "@/shared/lib/error/api.error";
import { EyeIcon, EyeOffIcon } from "lucide-react";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [showPass, setShowPass] = useState<boolean>(false);

  const route = useRouter();

  const initialState: signinState = {
    errors: {},
    message: null,
  };

  const loginAction = async (
    prevState: signinState,
    formData: FormData,
  ): Promise<signinState> => {
    const validation = SigninValidation(prevState, formData);

    if (
      Object.values(validation.errors ?? {}).some(
        (errors) => errors && errors.length > 0,
      )
    ) {
      return validation;
    }

    try {
      const response = await signIn("credentials", {
        email: formData.get("email"),
        password: formData.get("password"),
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

      route.replace("/");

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
  return (
    <form
      action={formAction}
      className={cn("max-md:w-[100%] flex flex-col gap-8", className)}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">
            Login to your account
            <ThemeToggle />
          </h1>
          <p className="text-sm text-balance text-muted-foreground">
            Enter your email below to login to your account
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="m@example.com"
            required
            aria-invalid={!!state.errors?.email?.length}
            aria-describedby="input-email"
            className="h-[2.3rem]"
          />
          <div id="input-email" aria-live="polite">
            {state.errors?.email?.map((error) => (
              <p key={error} className="text-red-500">
                {error}
              </p>
            ))}
          </div>
        </Field>
        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <a
              href="#"
              className="ml-auto text-sm underline-offset-4 hover:underline"
            >
              Forgot your password?
            </a>
          </div>
          <div className="relative w-full">
            <Input
              id="password"
              type={showPass ? "text" : "password"}
              name="password"
              required
              aria-describedby="input-password"
              className="pr-11"
            />

            <button
              type="button"
              onClick={() => setShowPass((prev) => !prev)}
              className="absolute right-3 top-0 bottom-0 my-auto flex h-8 w-8 items-center justify-center"
              tabIndex={-1}
            >
              {showPass ? (
                <EyeIcon className="size-4" />
              ) : (
                <EyeOffIcon className="size-4" />
              )}
            </button>
          </div>
          <div id="input-password" aria-live="polite">
            {state.errors?.password?.map((error) => (
              <p key={error} className="text-red-500">
                {error}
              </p>
            ))}
          </div>
        </Field>
        <Field>
          <Button type="submit" aria-label="submit button">
            {isPending ? "Signing in..." : "Sign in"}
          </Button>
        </Field>
        <FieldSeparator>Or continue with</FieldSeparator>
        <Field>
          <Button variant="outline" type="button">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path
                d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
                fill="currentColor"
              />
            </svg>
            Login with GitHub
          </Button>
          <FieldDescription className="text-center">
            Don&apos;t have an account?{" "}
            <Link
              href={signInUp.Signup.href}
              className="underline underline-offset-4"
            >
              {signInUp.Signup.name}
            </Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
