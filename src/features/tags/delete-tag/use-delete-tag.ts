"use client";

import { useQueryClient } from "@tanstack/react-query";

import { useTagControllerDeleteTag } from "@/shared/api/generated";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { ApiError } from "@/shared/lib/error/api.error";

export function useDeleteTag(accessToken: string) {
  const queryClient = useQueryClient();

  const { mutate: deleteTag, isPending } = useTagControllerDeleteTag({
    request: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
    mutation: {
      onSuccess: () => {
        notificationManager.success("Tag Deleted", "Tag successfully deleted.");

        queryClient.invalidateQueries({
          queryKey: ["/tags"],
        });
      },

      onError: (error: Error) => {
        const appError = new ApiError(
          new Error(error.message || "Delete Tag failed."),
        );

        notificationManager.error("Delete Tag Failed", appError.displayMessage);
      },
    },
  });

  return { deleteTag, isPending };
}
