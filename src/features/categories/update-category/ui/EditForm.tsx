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

import { useCategoriesControllerGetCategory } from "@/shared/api/generated";
import { useUpdateCategory } from "../api/use-update-category";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  name: z
    .string()
    .min(5, "Category name must be at least 5 characters.")
    .max(32, "Category name must be at most 32 characters."),
});
type EditCategoryProps = {
  accessToken: string;
  categoryId: number;
};

export function EditCategory({ accessToken, categoryId }: EditCategoryProps) {
  const { data: category } = useCategoriesControllerGetCategory(categoryId);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
    },
  });
  const { reset } = form;
  React.useEffect(() => {
    if (!category) return;
    reset({
      name: category.name,
    });
  }, [category, reset]);

  const { updateCategory, isPending } = useUpdateCategory(accessToken);

  const router = useRouter();

  function onSubmit(data: z.infer<typeof formSchema>) {
    updateCategory(
      {
        id: categoryId,
        data: {
          name: data.name,
        },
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
        <CardTitle>Edit Category</CardTitle>
        <CardDescription>Update the category information.</CardDescription>
      </CardHeader>

      <CardContent>
        <form id="edit-category-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="category-name">Category Name</FieldLabel>

                  <Input
                    {...field}
                    id="category-name"
                    placeholder="Category name..."
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="flex justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => form.reset({ name: category?.name ?? "" })}
        >
          Reset
        </Button>

        <Button type="submit" form="edit-category-form" disabled={isPending}>
          {isPending ? "Updating..." : "Update Category"}
        </Button>
      </CardFooter>
    </Card>
  );
}
