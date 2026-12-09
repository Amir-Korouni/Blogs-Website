"use client";
import { Form } from "@base-ui/react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../shared/ui/dialog";
import { Button } from "../../shared/ui/button";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { useAuthControllerChangePassword } from "@/shared/api/generated";
import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { ApiError } from "@/shared/lib/error/api.error";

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

const EditPass = () => {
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
        notificationManager.success(
          "User was Updated",
          "User was successfully Updated.",
        );
        queryClient.invalidateQueries({
          queryKey: ["/tags"],
        });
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
    updatePass({
      data: data,
    });
  }

  const [showPass, setShowPass] = useState<boolean>(false);

  return (
    <Dialog>
      <Form>
        <DialogTrigger
          render={
            <Button type="button" className="w-full">
              Change Password
            </Button>
          }
        />
        <DialogContent className="sm:max-w sm:max-h">
          <DialogHeader>
            <DialogTitle>Edit Password</DialogTitle>
            <DialogDescription>
              Make changes to your password profile here. Click save when
              you&apos;re done.
            </DialogDescription>
          </DialogHeader>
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
                    <div className="relative">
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
                      <button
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
                        className="pr-11"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                      <button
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
          </Form>
          <DialogFooter>
            <DialogClose
              render={
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => form.reset()}
                >
                  Cancel
                </Button>
              }
            />
            <Button type="submit" form="form-rhf-ChangePass">
              {isPending ? "Changing" : "Change Password"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Form>
    </Dialog>
  );
};

export default EditPass;
