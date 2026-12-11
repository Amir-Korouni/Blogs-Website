"use client";

import { useQueryClient } from "@tanstack/react-query";

import { useCategoriesControllerDeleteCategory } from "@/shared/api/generated";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { ApiError } from "@/shared/lib/error/api.error";

export function useDeleteCategory(accessToken: string) {
  const queryClient = useQueryClient();

  const { mutate: deleteCategory, isPending } =
    useCategoriesControllerDeleteCategory({
      request: {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },

      mutation: {
        onSuccess: () => {
          notificationManager.success(
            "Category Deleted",
            "Category successfully deleted.",
          );

          queryClient.invalidateQueries({
            queryKey: ["/categories"],
          });
        },

        onError: (error: Error) => {
          const appError = new ApiError(
            new Error(error.message || "Delete Category failed."),
          );

          notificationManager.error(
            "Delete Category Failed",
            appError.displayMessage,
          );
        },
      },
    });

  return {
    deleteCategory,
    isPending,
  };
}
