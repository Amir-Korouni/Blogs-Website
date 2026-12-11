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
import {
  postsControllerUpdatePost,
  useCategoriesControllerGetCategories,
  usePostsControllerGetPost,
  useTagControllerGetTags,
} from "@/shared/api/generated";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { ApiError } from "@/shared/lib/error/api.error";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { useSession } from "next-auth/react";
import { useUploadMedia } from "@/features/media/upload-media/api/useUploadMedia";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { MultiSelect } from "@/shared/ui/MultiSelect";

const formSchema = z.object({
  title: z.string().min(5).max(200),
  content: z.string().min(1),
  excerpt: z.string().min(5),
  status: z.enum(["draft", "published"]),
  categoryId: z.coerce.number().min(1),
  tagIds: z.array(z.number()),
  coverMediaId: z.number().min(1).optional(),
});

type EditPostsType = {
  id: number;
  redirectTo: string;
};

export const EditPosts = ({ id, redirectTo }: EditPostsType) => {
  const { data: post } = usePostsControllerGetPost(Number(id));

  const [selectedCover, setSelectedCover] = React.useState<File | null>(null);

  const [coverPreview, setCoverPreview] = React.useState<string | null>(null);

  const { mutateAsync: uploadMedia, isPending } = useUploadMedia();

  type EditPostFormInput = z.input<typeof formSchema>;
  type EditPostFormValues = z.output<typeof formSchema>;

  const form = useForm<EditPostFormInput, any, EditPostFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      content: "",
      excerpt: "",
      status: "draft",
      categoryId: 0,
      tagIds: [],
      coverMediaId: 0,
    },
  });
  const { reset } = form;
  React.useEffect(() => {
    if (!post) return;

    reset({
      title: post.title,
      content: post.content,
      excerpt: post.excerpt,
      status: post.status,
      categoryId: post.category.id,
      tagIds: post.tags.map((tag) => tag.id),
      coverMediaId: post.coverMedia?.id ?? 0,
    });
  }, [post, reset]);

  const { data: categories } = useCategoriesControllerGetCategories();
  const { data: tags } = useTagControllerGetTags();
  const router = useRouter();
  const { data: session } = useSession();
  async function onSubmit(data: EditPostFormValues) {
    try {
      let coverMediaId = data.coverMediaId;

      if (selectedCover) {
        const uploadedMedia = await uploadMedia({
          file: selectedCover,
          token: session?.user?.accessToken,
        });

        coverMediaId = uploadedMedia.data.id;
      }

      await postsControllerUpdatePost(
        id,
        {
          ...data,
          coverMediaId,
        },
        {
          headers: {
            Authorization: `Bearer ${session?.user?.accessToken}`,
          },
        },
      );

      notificationManager.success("Post Updated", "Post successfully updated.");
      router.replace(redirectTo);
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
              name="status"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Post Status</FieldLabel>

                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                    </SelectContent>
                  </Select>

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
                  <FieldLabel>Category</FieldLabel>

                  <Select
                    value={field.value?.toString() ?? ""}
                    onValueChange={(value) => field.onChange(Number(value))}
                  >
                    <SelectTrigger aria-invalid={fieldState.invalid}>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>

                    <SelectContent>
                      {categories?.map((category) => (
                        <SelectItem
                          key={category.id}
                          value={String(category.id)}
                        >
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="tagIds"
              render={({ field }) => (
                <MultiSelect
                  options={(tags ?? []).map((tag) => ({
                    label: tag.name,
                    value: String(tag.id),
                  }))}
                  value={field.value.map(String)}
                  onValueChange={(values) => field.onChange(values.map(Number))}
                  placeholder="Select tags"
                  disabled={isPending}
                />
              )}
            />

            <Field>
              <FieldLabel htmlFor="post-cover">Cover Image</FieldLabel>

              <Input
                id="post-cover"
                type="file"
                accept="image/*"
                onChange={(event) => {
                  const file = event.target.files?.[0];

                  if (!file) return;

                  setSelectedCover(file);

                  setCoverPreview((previous) => {
                    if (previous) URL.revokeObjectURL(previous);

                    return URL.createObjectURL(file);
                  });
                }}
              />

              {coverPreview && (
                <img
                  src={coverPreview}
                  alt="Cover preview"
                  className="mt-3 w-full max-w-md aspect-video object-cover rounded-lg"
                />
              )}
            </Field>
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter>
        <Field orientation="horizontal">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (!post) return;

              form.reset({
                title: post.title,
                content: post.content,
                excerpt: post.excerpt,
                status: post.status,
                categoryId: post.category.id,
                tagIds: post.tags.map((tag) => tag.id),
                coverMediaId: post.coverMedia?.id,
              });

              setSelectedCover(null);
              setCoverPreview(null);
            }}
          >
            Reset
          </Button>

          <Button type="submit" form="form-rhf-demo" disabled={isPending}>
            {isPending ? "Uploading..." : "Update Post"}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
};
