"use client";

import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

import { useTagControllerUpdateTag } from "@/shared/api/generated";
import { ApiError } from "@/shared/lib/error/api.error";
import { notificationManager } from "@/shared/lib/notifications/notifications";

export function useUpdateTag(accessToken: string) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate: updateTag, isPending } = useTagControllerUpdateTag({
    request: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
    mutation: {
      onSuccess: () => {
        notificationManager.success("Tag Updated", "Tag successfully updated.");

        queryClient.invalidateQueries({
          queryKey: ["/tags"],
        });

        router.push("/admin/tags");
      },

      onError: (error: Error) => {
        const appError = new ApiError(
          new Error(error.message || "Update Tag failed."),
        );

        notificationManager.error("Update Tag Failed", appError.displayMessage);
      },
    },
  });

  return { updateTag, isPending };
}
