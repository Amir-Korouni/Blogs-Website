"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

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
import { useUsersControllerGetUser } from "@/shared/api/generated";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useEditUser } from "../api/use-edit-user";
import {
  EditUserInput,
  editUserSchema,
  EditUserValues,
} from "../model/edit-user.schema";
import { useRouter } from "next/navigation";

type editUserType = {
  userId: number;
  accessToken: string | undefined;
};

export function EditUser({ userId, accessToken }: editUserType) {
  const { data: user } = useUsersControllerGetUser(Number(userId), {
    request: {
      headers: { Authorization: `Bearer ${accessToken}` },
    },
  });

  const form = useForm<EditUserInput, undefined, EditUserValues>({
    resolver: zodResolver(editUserSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  const router = useRouter();

  const { reset } = form;
  React.useEffect(() => {
    if (!user) return;
    reset({
      username: user.username ?? "",
      email: user.email ?? "",
      password: "",
    });
  }, [user, reset]);

  const { mutate: editUsers, isPending } = useEditUser({
    accessToken: accessToken ?? "",
  });
  function onSubmit(data: EditUserValues) {
    if (!Number.isInteger(userId) || userId <= 0) {
      toast.error("Invalid User ID");
      return;
    }

    editUsers(
      {
        id: userId,
        data,
      },
      {
        onSuccess: () => {
          router.push("/admin/users");
        },
      },
    );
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
