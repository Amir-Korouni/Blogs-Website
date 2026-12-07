"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../shared/ui/card";
import { Form } from "@base-ui/react";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "../../../shared/ui/field";
import { Input } from "../../../shared/ui/input";
import { Button } from "../../../shared/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useTagControllerGetTag,
  useTagControllerUpdateTag,
} from "@/shared/api/generated";
import React from "react";
import { ApiError } from "@/shared/lib/error/api.error";
import { notificationManager } from "@/shared/lib/notifications/notifications";

const formSchema = z.object({
  tag: z.string().min(5).max(32),
});

type EditTagsType = {
  tagId: number;
};

export function EditTags({ tagId }: EditTagsType) {
  const { data: tagData } = useTagControllerGetTag(tagId);

  console.log(tagData);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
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

  const { data: session } = useSession();
  const queryClient = useQueryClient();
  const router = useRouter();

  const { mutate: editTag, isPending } = useTagControllerUpdateTag({
    request: {
      headers: {
        Authorization: `Bearer ${session?.user.accessToken}`,
      },
    },
    mutation: {
      onSuccess: () => {
        notificationManager.success(
          "Category Updated",
          "Category successfully Updated.",
        );
        queryClient.invalidateQueries({
          queryKey: ["/tags"],
        });
        router.push("/admin/tags");
      },
      onError: (error: Error) => {
        const appError = new ApiError(
          new Error(error.message ?? "Update Category failed."),
        );

        notificationManager.error(
          "Update Category Failed",
          appError.displayMessage,
        );
      },
    },
  });

  function onSubmit(data: z.infer<typeof formSchema>) {
    if (!Number.isInteger(tagId) || tagId <= 0) {
      toast.error("Invalid tag ID");
      return;
    }
    editTag({
      id: tagId,
      data: {
        name: data.tag,
      },
    });
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Edit Tags</CardTitle>
        <CardDescription>Edit tags with Id.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="tag"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">Tag</FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Tag ...."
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
            {isPending ? "Updating" : "Update Tag"}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
