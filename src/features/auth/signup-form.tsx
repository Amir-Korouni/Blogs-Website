"use client";

import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { signInUp } from "@/shared/config/navigation.config";
import {
  signupSchema,
  signupState,
} from "@/shared/lib/validations/auth.validation";
import Link from "next/link";
import { useActionState, useState } from "react";
import { useRouter } from "next/navigation";
import { authControllerRegister } from "@/shared/api/generated";
import { ApiError } from "@/shared/lib/error/api.error";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { EyeIcon, EyeOffIcon } from "lucide-react";

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
  const initialState: signupState = { errors: {}, message: null };

  const route = useRouter();

  const signupAction = async (
    prevState: signupState,
    formData: FormData,
  ): Promise<signupState> => {
    const validated = signupSchema.safeParse({
      username: formData.get("username"),
      email: formData.get("email"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
    });

    if (!validated.success) {
      return {
        errors: validated.error.flatten().fieldErrors,
        message: "Please correct the errors below.",
      };
    }

    try {
      const { username, email, password } = validated.data;

      await authControllerRegister({
        username,
        email,
        password,
      });

      notificationManager.success(
        "Registration Successful",
        "Welcome to our website!",
      );

      route.replace("/signin");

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
  const [showPass, setShowPass] = useState<boolean>(false);
  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="username">Username</FieldLabel>

              <Input
                id="username"
                name="username"
                type="text"
                placeholder="Amir_Ko"
                required
                aria-invalid={!!state.errors?.username?.length}
                aria-describedby="input-username"
              />

              <div id="input-username" aria-live="polite">
                {state.errors?.username?.map((error) => (
                  <p key={error} className="text-red-500">
                    {error}
                  </p>
                ))}
              </div>
            </Field>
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
              />

              <FieldDescription>
                We&apos;ll use this to contact you. We will not share your email with
                anyone else.
              </FieldDescription>

              <div id="input-email" aria-live="polite">
                {state.errors?.email?.map((error) => (
                  <p key={error} className="text-red-500">
                    {error}
                  </p>
                ))}
              </div>
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>

              <div className="relative w-full">
                <Input
                  id="password"
                  name="password"
                  type={showPass ? "text" : "password"}
                  required
                  aria-invalid={!!state.errors?.password?.length}
                  aria-describedby="input-password"
                  className="pr-11"
                />

                <button
                  type="button"
                  className="absolute right-3 top-0 bottom-0 my-auto flex h-8 w-8 items-center justify-center"
                  onClick={() => setShowPass((prev) => !prev)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                >
                  {showPass ? (
                    <EyeIcon className="size-4" />
                  ) : (
                    <EyeOffIcon className="size-4" />
                  )}
                </button>
              </div>

              <FieldDescription>
                Must be at least 8 characters long.
              </FieldDescription>

              <div id="input-password" aria-live="polite">
                {state.errors?.password?.map((error) => (
                  <p key={error} className="text-red-500">
                    {error}
                  </p>
                ))}
              </div>
            </Field>
            <Field>
              <FieldLabel htmlFor="confirm-password">
                Confirm Password
              </FieldLabel>
              <Input
                id="confirm-password"
                type={showPass ? "text" : "password"}
                name="confirm-password"
                required
              />
              <FieldDescription>Please confirm your password.</FieldDescription>
            </Field>
            <FieldGroup>
              <Field>
                <Button type="submit" disabled={isPending}>
                  {isPending ? "Creating..." : "Create Account"}
                </Button>

                <Button variant="outline" type="button">
                  Sign up with Google
                </Button>

                <FieldDescription className="px-6 text-center">
                  Already have an account?{" "}
                  <Link href={signInUp.Signin.href}>
                    {signInUp.Signin.name}
                  </Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
