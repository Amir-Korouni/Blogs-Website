"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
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

import type { useQueryAuth } from "@/shared/Types/general.type";

import { createCategorySchema } from "../model/create-category.schema";
import { useCreateCategory } from "../api/use-create-category";
import { useRouter } from "next/navigation";
const formSchema = z.object({
  name: z
    .string()
    .min(5, "Bug title must be at least 5 characters.")
    .max(32, "Bug title must be at most 32 characters."),
});

export function CreateCategory({ accessToken }: useQueryAuth) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
    },
  });

  const router = useRouter();

  const { createCategory, isPending } = useCreateCategory(accessToken);

  function onSubmit(data: z.infer<typeof createCategorySchema>) {
    createCategory(
      {
        data,
      },
      {
        onSuccess: () => {
          router.push("/admin/categories");
        },
      },
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Add Category</CardTitle>
        <CardDescription>Add Category</CardDescription>
      </CardHeader>
      <CardContent>
        <Form
          id="form-rhf-demo"
          onSubmit={form.handleSubmit(onSubmit)}
          action="/admin/categories"
        >
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    category name
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Category Name...."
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
          <Button type="submit" form="form-rhf-demo">
            {isPending ? "Creating..." : "Craete Category"}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
