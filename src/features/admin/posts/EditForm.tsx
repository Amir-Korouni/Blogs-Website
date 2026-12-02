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
import { useRouter } from "next/navigation";
import { postsControllerUpdatePost } from "@/shared/api/generated";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { ApiError } from "@/shared/lib/error/api.error";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { useSession } from "next-auth/react";

const formSchema = z.object({
  title: z.string().min(5).max(200),
  content: z.string().min(1),
  excerpt: z.string().min(5),
  categoryId: z.coerce.number().min(1),
  tagIds: z.array(z.number()),
  coverMediaId: z.number().min(1).optional(),
});

type EditPostsType = {
  id: number;
};

export const EditPosts = ({ id }: EditPostsType) => {
  type EditPostFormInput = z.input<typeof formSchema>;
  type EditPostFormValues = z.output<typeof formSchema>;
  const form = useForm<EditPostFormInput, any, EditPostFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      content: "",
      excerpt: "",
      categoryId: 1,
      tagIds: [],
      coverMediaId: undefined,
    },
  });

  const router = useRouter();
  const { data: session } = useSession();
  async function onSubmit(data: z.infer<typeof formSchema>) {
    try {
      console.log("Updating data:", data);

      const response = await postsControllerUpdatePost(id, data, {
        headers: {
          Authorization: `Bearer ${session?.user?.accessToken}`,
        },
      });

      console.log("API response:", response);

      notificationManager.success("Post Updated", "Post successfully Updated.");
      router.replace("/admin/posts");
    } catch (error) {
      console.error("Failed to update post:", error);

      const appError = new ApiError(
        new Error(
          error instanceof Error ? error.message : "Update Post failed.",
        ),
      );

      notificationManager.error("Updated Post Failed", appError.displayMessage);
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Edit Post</CardTitle>
        <CardDescription>Update post information.</CardDescription>
      </CardHeader>

      <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="post-title">Title</FieldLabel>
                  <Input
                    {...field}
                    id="post-title"
                    placeholder="Post title..."
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="content"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="post-content">Content</FieldLabel>
                  <Textarea
                    {...field}
                    id="post-content"
                    placeholder="Write your post content..."
                    className="min-h-64 resize-y"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Excerpt */}
            <Controller
              name="excerpt"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="post-excerpt">Excerpt</FieldLabel>
                  <Textarea
                    {...field}
                    id="post-excerpt"
                    placeholder="Short post summary..."
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="categoryId"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="post-category">Category ID</FieldLabel>
                  <Input
                    id="post-category"
                    type="number"
                    min={1}
                    value={field.value ?? ""}
                    onChange={field.onChange}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="tagIds"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="post-tags">Tag IDs</FieldLabel>
                  <Input
                    id="post-tags"
                    placeholder="Example: 1, 2, 3"
                    value={field.value.join(", ")}
                    onChange={(event) => {
                      const ids = event.target.value
                        .split(",")
                        .map((value) => value.trim())
                        .filter(Boolean)
                        .map(Number)
                        .filter((id) => Number.isInteger(id) && id > 0);

                      field.onChange(ids);
                    }}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="coverMediaId"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="post-cover">
                    Cover Media ID (Optional)
                  </FieldLabel>
                  <Input
                    id="post-cover"
                    type="number"
                    min={1}
                    placeholder="Enter media ID..."
                    value={field.value ?? ""}
                    onChange={(event) => {
                      const value = event.target.value;

                      field.onChange(value === "" ? undefined : Number(value));
                    }}
                    aria-invalid={fieldState.invalid}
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

      <CardFooter>
        <Field orientation="horizontal">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>

          <Button type="submit" form="form-rhf-demo">
            Update Post
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
};
