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
import { Status } from "@/shared/config/dropDownLists.config";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../shared/ui/select";
import { Input } from "../../../shared/ui/input";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  mediaControllerUpload,
  postsControllerCreatePost,
} from "@/shared/api/generated";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { ApiError } from "@/shared/lib/error/api.error";
import axios from "axios";
import { Textarea } from "@/shared/ui/textarea";
import createPostSchema from "@/features/create-post/model/craete.schema";
import EditorClient from "./EditorClient.tsx";

export function CreatePostsAdmin() {
  type EditPostFormInput = z.input<typeof createPostSchema>;
  type EditPostFormValues = z.output<typeof createPostSchema>;
  const form = useForm<EditPostFormInput, any, EditPostFormValues>({
    resolver: zodResolver(createPostSchema),
    defaultValues: {
      title: "",
      content: "",
      excerpt: "",
      status: "draft",
      categoryId: undefined,
      tagIds: [],
      coverMediaId: undefined,
    },
  });

  const router = useRouter();

  const [coverPreview, setCoverPreview] = React.useState<string | null>(null);
  const [isUploading, setIsUploading] = React.useState(false);

  const { data: session } = useSession();
  async function onSubmit(data: z.output<typeof createPostSchema>) {
    console.log("POST PAYLOAD:", data);
    try {
      if (!data.coverMediaId) {
        notificationManager.error(
          "Missing Cover",
          "Please upload a cover image.",
        );
        return;
      }
      const response = await postsControllerCreatePost(data, {
        headers: {
          Authorization: `Bearer ${session?.user?.accessToken}`,
        },
      });
      console.log("API response:", response);
      notificationManager.success("Post Created", "Post successfully created.");
      router.replace("/dashboard");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("Backend validation error:", error.response?.data);
      } else {
        console.error(error);
      }
      const appError = new ApiError(
        new Error(
          error instanceof Error ? error.message : "Delete Post failed.",
        ),
      );

      notificationManager.error("Delete Post Failed", appError.displayMessage);
    }
  }

  const handleCoverUpload = async (file: File) => {
    try {
      setIsUploading(true);

      const response = await mediaControllerUpload(
        { file },
        {
          headers: {
            Authorization: `Bearer ${session?.user?.accessToken}`,
          },
        },
      );

      const media = response as unknown as { id?: number };

      if (!media?.id) {
        throw new Error("Media ID was not returned by the API");
      }

      form.setValue("coverMediaId", media.id, {
        shouldValidate: true,
      });

      setCoverPreview(URL.createObjectURL(file));
    } catch (error) {
      console.error("Cover upload failed:", error);
      if (axios.isAxiosError(error)) {
        console.log("Status:", error.response?.status);
        console.log("Backend error:", error.response?.data);
      } else {
        console.error(error);
      }
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Create a Posts</CardTitle>
        <CardDescription>You able to create a post.</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id="form-rhf-demo"
          onSubmit={form.handleSubmit(onSubmit, (errors) => {
            console.log("Validation errors:", errors);
            toast.error("Please check your form fields.");
          })}
        >
          <FieldGroup>
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">Title</FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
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
                  <FieldLabel>Content</FieldLabel>

                  <EditorClient />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            {/* <Controller
              name="content"
              control={form.control}
              render={({ field }) => (
                <Textarea
                  placeholder="Write your post content..."
                  className="min-h-64 resize-y"
                  {...field}
                />
              )}
            /> */}

            <Controller
              name="excerpt"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">Excerpt</FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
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
                  <FieldLabel htmlFor="form-rhf-demo-title">Status</FieldLabel>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>

                    <SelectContent>
                      {Status.map((item) => (
                        <SelectItem key={item} value={item}>
                          {item}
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
              name="categoryId"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    categortIds
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    type="number"
                    autoComplete="off"
                    value={field.value ?? ""}
                    onChange={(event) =>
                      field.onChange(event.target.valueAsNumber)
                    }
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
                  <FieldLabel htmlFor="form-rhf-demo-title">tagsIds</FieldLabel>
                  <Input
                    type="text"
                    onChange={(event) => {
                      const ids = event.target.value
                        .split(",")
                        .filter((id) => id.trim() !== "")
                        .map((id) => Number(id.trim()));

                      field.onChange(ids);
                    }}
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
                <Field>
                  <FieldLabel>Cover Image</FieldLabel>

                  <Input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    disabled={isUploading}
                    onChange={(event) => {
                      const file = event.target.files?.[0];

                      if (file) {
                        void handleCoverUpload(file);
                      }
                    }}
                  />

                  {isUploading && (
                    <p className="text-sm text-muted-foreground">
                      Uploading image...
                    </p>
                  )}

                  {coverPreview && (
                    <div className="mt-3">
                      <img
                        src={coverPreview}
                        alt="Cover preview"
                        className="w-full max-w-md aspect-video object-cover rounded-lg"
                      />
                    </div>
                  )}

                  {field && null}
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
          <Button type="submit" form="form-rhf-demo" disabled={isUploading}>
            {isUploading ? "Uploading..." : "Create Post"}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
