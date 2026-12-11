"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useSession } from "next-auth/react";

import { useTagControllerGetTag } from "@/shared/api/generated";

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

import {
  updateTagSchema,
  type UpdateTagValues,
} from "../model/update-tag.schema";
import { useUpdateTag } from "../api/use-update-tag";
import { useRouter } from "next/navigation";

type EditTagProps = {
  tagId: number;
};

export function EditTagForm({ tagId }: EditTagProps) {
  const { data: tagData } = useTagControllerGetTag(tagId);
  const { data: session, status } = useSession();

  const form = useForm<UpdateTagValues>({
    resolver: zodResolver(updateTagSchema),
    defaultValues: {
      tag: "",
    },
  });

  const { reset } = form;

  React.useEffect(() => {
    if (!tagData) return;

    reset({
      tag: tagData.name,
    });
  }, [tagData, reset]);

  const accessToken = session?.user.accessToken;

  const router = useRouter();

  const { updateTag, isPending } = useUpdateTag(accessToken ?? "");

  function onSubmit(data: UpdateTagValues) {
    if (!accessToken) return;

    if (!Number.isInteger(tagId) || tagId <= 0) {
      return;
    }

    updateTag(
      {
        id: tagId,
        data: {
          name: data.tag,
        },
      },
      {
        onSuccess: () => {
          router.push("/admin/tags");
        },
      },
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Edit Tag</CardTitle>
        <CardDescription>Update your tag information.</CardDescription>
      </CardHeader>

      <CardContent>
        <Form id="edit-tag-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="tag"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="edit-tag-input">Tag</FieldLabel>

                  <Input
                    {...field}
                    id="edit-tag-input"
                    aria-invalid={fieldState.invalid}
                    placeholder="Tag name..."
                    autoComplete="off"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </Form>
      </CardContent>

      <CardFooter>
        <Field orientation="horizontal">
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              form.reset({
                tag: tagData?.name ?? "",
              })
            }
          >
            Reset
          </Button>

          <Button
            type="submit"
            form="edit-tag-form"
            disabled={isPending || status !== "authenticated" || !tagData}
          >
            {isPending ? "Updating..." : "Update Tag"}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
