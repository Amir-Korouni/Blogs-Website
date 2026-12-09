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
import { Form } from "@base-ui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { useAuthControllerChangePassword } from "@/shared/api/generated";
import { EyeIcon, EyeOffIcon } from "lucide-react";

const formSchema = z.object({
  currentPassword: z.string().min(1, "Password must be at least 1 characters."),
  newPassword: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(255, "Password must be at most 255 characters."),
  confirmPassword: z
    .string()
    .min(5, "Password must be at least 5 characters.")
    .max(32, "Password must be at most 32 characters."),
});

export function ChangePass() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const { data: session } = useSession();
  const queryClient = useQueryClient();

  const { mutate: updatePass, isPending } = useAuthControllerChangePassword({
    request: {
      headers: {
        Authorization: `Bearer ${session?.user.accessToken}`,
      },
    },
    mutation: {
      onSuccess: () => {
        toast.success("update a password successfully.");
        queryClient.invalidateQueries({
          queryKey: ["/tags"],
        });
      },
      onError: (error) => {
        console.error("Failed to update password:", error);
        toast.error("Failed to update password.");
      },
    },
  });

  function onSubmit(data: z.infer<typeof formSchema>) {
    updatePass({
      data: data,
    });
  }

  const [showPass, setShowPass] = React.useState<boolean>(false);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Change Password</CardTitle>
        <CardDescription>
          If you want change your password, fill this form.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form id="form-rhf-ChangePass" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="currentPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-ChangePass-title">
                    Current Password
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-ChangePass-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="your Current Password ...."
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="newPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-ChangePass-title">
                    New Password
                  </FieldLabel>
                  <div className="relative w-full">
                    <Input
                      {...field}
                      id="form-rhf-ChangePass-title"
                      aria-invalid={fieldState.invalid}
                      placeholder="New Password ...."
                      autoComplete="off"
                      type={showPass ? "text" : "password"}
                      className="pr-11"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                    <Button
                      variant={"ghost"}
                      className="absolute right-3 top-0 bottom-0 my-auto flex h-8 w-8 items-center justify-center"
                      onClick={() => setShowPass(!showPass)}
                    >
                      {showPass ? (
                        <EyeIcon className="size-4 " />
                      ) : (
                        <EyeOffIcon className="size-4 " />
                      )}
                    </Button>
                  </div>
                </Field>
              )}
            />

            <Controller
              name="confirmPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field className="relative" data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-ChangePass-title">
                    Confirm Password
                  </FieldLabel>
                  <div className="relative w-full">
                    <Input
                      {...field}
                      id="form-rhf-ChangePass-title"
                      aria-invalid={fieldState.invalid}
                      placeholder="Confirm Password ...."
                      autoComplete="off"
                      type={showPass ? "text" : "password"}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                    <Button
                      variant={"ghost"}
                      className="absolute right-3 top-0 bottom-0 my-auto flex h-8 w-8 items-center justify-center"
                      onClick={() => setShowPass(!showPass)}
                    >
                      {showPass ? (
                        <EyeIcon className="size-4 " />
                      ) : (
                        <EyeOffIcon className="size-4 " />
                      )}
                    </Button>
                  </div>
                </Field>
              )}
            />
          </FieldGroup>
        </Form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button type="submit" form="form-rhf-ChangePass">
            {isPending ? "Updating" : "Update Password"}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
