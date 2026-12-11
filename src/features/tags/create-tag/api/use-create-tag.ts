"use client";

import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

import { useTagControllerCreateTag } from "@/shared/api/generated";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { ApiError } from "@/shared/lib/error/api.error";

export function useCreateTag(accessToken: string) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate: createTag, isPending } = useTagControllerCreateTag({
    request: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
    mutation: {
      onSuccess: () => {
        notificationManager.success("Tag Created", "Tag created successfully.");

        queryClient.invalidateQueries({
          queryKey: ["/tags"],
        });

        router.replace("/admin/tags");
      },

      onError: (error: Error) => {
        const appError = new ApiError(
          new Error(error.message || "Failed to create tag."),
        );

        notificationManager.error("Creation Failed", appError.displayMessage);
      },
    },
  });

  return { createTag, isPending };
}
