"use client";

import { usePostsControllerDeletePost } from "@/shared/api/generated";
import { ApiError } from "@/shared/lib/error/api.error";
import { notificationManager } from "@/shared/lib/notifications/notifications";

export function useDeletePost(accessToken?: string) {
  return usePostsControllerDeletePost({
    request: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
    mutation: {
      onSuccess: () => {
        notificationManager.success("Post deleted successfully");
      },
      onError: (error: Error) => {
        notificationManager.error(new ApiError(error).message);
      },
    },
  });
}
    