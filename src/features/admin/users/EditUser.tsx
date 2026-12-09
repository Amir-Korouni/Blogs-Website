"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
  useUsersControllerGetUser,
  useUsersControllerUpdateUser,
} from "@/shared/api/generated";
import { useSession } from "next-auth/react";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { ApiError } from "@/shared/lib/error/api.error";
import { EyeIcon, EyeOffIcon } from "lucide-react";

const formSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters.")
    .max(50, "Username must be at most 50 characters."),

  email: z
    .string()
    .email()
    .max(255, "Bug title must be at most 255 characters."),

  password: z
    .string()
    .min(8, "Bug title must be at least 8 characters.")
    .max(255, "Bug title must be at most 255 characters.")
    .or(z.literal("")),
});

type editUserType = {
  userId: number;
  accessToken: string | undefined;
};

type FormInput = z.input<typeof formSchema>;
type FormOutput = z.output<typeof formSchema>;

export function EditUser({ userId, accessToken }: editUserType) {
  const { data: session } = useSession();
  const { data: user } = useUsersControllerGetUser(Number(userId), {
    request: {
      headers: { Authorization: `Bearer ${session?.user?.accessToken}` },
    },
  });

  const form = useForm<FormInput, undefined, FormOutput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  const { reset } = form;
  React.useEffect(() => {
    if (!user) return;
    reset({
      username: user.username ?? "",
      email: user.email ?? "",
      password: "",
    });
  }, [user, reset]);

  const queryClient = useQueryClient();
  const router = useRouter();

  const { mutate: editUsers, isPending } = useUsersControllerUpdateUser({
    request: {
      headers: { Authorization: `Bearer ${accessToken}` },
    },
    mutation: {
      onSuccess() {
        notificationManager.success(
          "User was Updated",
          "User was successfully Updated.",
        );
        queryClient.invalidateQueries({
          queryKey: ["/users"],
        });
        router.push("/admin/users");
      },

      onError: (error: Error) => {
        const appError = new ApiError(
          new Error(error.message ?? "Update User failed."),
        );

        notificationManager.error(
          "Update User Failed",
          appError.displayMessage,
        );
      },
    },
  });

  function onSubmit(data: z.infer<typeof formSchema>) {
    if (!Number.isInteger(userId) || userId <= 0) {
      toast.error("Invalid User ID");
      return;
    }
    editUsers({
      id: userId,
      data: data,
    });
  }

  const [showPass, setShowPass] = React.useState<boolean>(false);
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Edit User</CardTitle>
        <CardDescription>Edit User with Id.</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="username"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    username
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="username ...."
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">email</FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="email...."
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    password
                  </FieldLabel>
                  <div className="relative w-full">
                    <Input
                      {...field}
                      value={field.value ?? ""}
                      id="form-rhf-demo-title"
                      aria-invalid={fieldState.invalid}
                      placeholder="password...."
                      autoComplete="new-password"
                      className="pr-11"
                      type={showPass ? "text" : "password"}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                    <button
                      type="button"
                      className="absolute right-3 top-0 bottom-0 my-auto flex h-8 w-8 items-center justify-center"
                      onClick={() => setShowPass(!showPass)}
                    >
                      {showPass ? (
                        <EyeIcon className="size-4 " />
                      ) : (
                        <EyeOffIcon className="size-4 " />
                      )}
                    </button>
                  </div>
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button type="submit" form="form-rhf-demo">
            {isPending ? "Updating" : "Update"}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
