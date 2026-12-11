"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useSession } from "next-auth/react";
import { Form } from "@base-ui/react";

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

import {
  createTagSchema,
  type CreateTagValues,
} from "../model/create-tag.schema";
import { useCreateTag } from "../api/use-create-tag";
import { useRouter } from "next/navigation";

export function CreateTagForm() {
  const { data: session, status } = useSession();

  const form = useForm<CreateTagValues>({
    resolver: zodResolver(createTagSchema),
    defaultValues: {
      tag: "",
    },
  });

  const accessToken = session?.user.accessToken;

  const router = useRouter();

  const { createTag, isPending } = useCreateTag(accessToken ?? "");

  function onSubmit(data: CreateTagValues) {
    if (!accessToken) return;

    createTag(
      {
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
        <CardTitle>Create Tag</CardTitle>
        <CardDescription>Create a new tag for your posts.</CardDescription>
      </CardHeader>

      <CardContent>
        <Form id="create-tag-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="tag"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="create-tag-input">Tag</FieldLabel>

                  <Input
                    {...field}
                    id="create-tag-input"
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
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>

          <Button
            type="submit"
            form="create-tag-form"
            disabled={isPending || status !== "authenticated"}
          >
            {isPending ? "Creating..." : "Create Tag"}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
