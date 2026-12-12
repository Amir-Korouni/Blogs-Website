"use client";

import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
} from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/shared/ui/field";

import {
  editProfileSchema,
  type EditProfileValues,
} from "../model/update-profile.schema";

import { useEditProfile } from "../api/use-update-profile";
import { useUsersControllerGetUser } from "@/shared/api/generated";

type EditProfileDialogProps = {
  userId: number;
  accessToken: string;
};

export function EditProfileDialog({
  userId,
  accessToken,
}: EditProfileDialogProps) {
  const { data: user } = useUsersControllerGetUser(userId, {
    request: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  });

  const form = useForm<EditProfileValues>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      username: "",
      email: "",
    },
  });

  const { reset } = form;

  useEffect(() => {
    if (!user) return;

    reset({
      username: user.username ?? "",
      email: user.email ?? "",
    });
  }, [user, reset]);

  const { updateProfile, isPending, setOpen, isOpen } = useEditProfile({
    userId,
    accessToken,
  });

  function onSubmit(data: EditProfileValues) {
    updateProfile(data);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button type="button" className="w-full">
            Edit Profile
          </Button>
        }
      />

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>

          <DialogDescription>
            Update your profile information here.
          </DialogDescription>
        </DialogHeader>

        <Form id="edit-profile-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="username"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="edit-profile-username">
                    Username
                  </FieldLabel>

                  <Input
                    {...field}
                    id="edit-profile-username"
                    aria-invalid={fieldState.invalid}
                    autoComplete="username"
                    placeholder="Your username"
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
                  <FieldLabel htmlFor="edit-profile-email">Email</FieldLabel>

                  <Input
                    {...field}
                    id="edit-profile-email"
                    type="email"
                    aria-invalid={fieldState.invalid}
                    autoComplete="email"
                    placeholder="example@gmail.com"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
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

          <Button type="submit" form="edit-profile-form" disabled={isPending}>
            {isPending ? "Updating..." : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
