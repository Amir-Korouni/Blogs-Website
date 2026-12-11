"use client";

import { useQueryClient } from "@tanstack/react-query";

import { useCategoriesControllerUpdateCategory } from "@/shared/api/generated";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { ApiError } from "@/shared/lib/error/api.error";

export function useUpdateCategory(accessToken: string) {
  const queryClient = useQueryClient();

  const { mutate: updateCategory, isPending } =
    useCategoriesControllerUpdateCategory({
      request: {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },

      mutation: {
        onSuccess: () => {
          notificationManager.success(
            "Category Updated",
            "Category successfully updated.",
          );

          queryClient.invalidateQueries({
            queryKey: ["/categories"],
          });
        },

        onError: (error: Error) => {
          const appError = new ApiError(
            new Error(error.message || "Update Category failed."),
          );

          notificationManager.error(
            "Update Category Failed",
            appError.displayMessage,
          );
        },
      },
    });

  return {
    updateCategory,
    isPending,
  };
}
