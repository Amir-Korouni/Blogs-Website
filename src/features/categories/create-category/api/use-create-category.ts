"use client";

import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

import { useCategoriesControllerCreateCategory } from "@/shared/api/generated";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { ApiError } from "@/shared/lib/error/api.error";

export function useCreateCategory(accessToken: string) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate: createCategory, isPending } =
    useCategoriesControllerCreateCategory({
      request: {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
      mutation: {
        onSuccess: () => {
          notificationManager.success(
            "Category Created",
            "Category created successfully.",
          );

          queryClient.invalidateQueries({
            queryKey: ["/categories"],
          });

          router.replace("/admin/categories");
        },

        onError: (error: Error) => {
          const appError = new ApiError(
            new Error(error.message ?? "Failed to create category."),
          );

          notificationManager.error("Creation Failed", appError.displayMessage);
        },
      },
    });

  return {
    createCategory,
    isPending,
  };
}
