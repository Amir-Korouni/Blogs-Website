"use client";

import { useAuthControllerChangePassword } from "@/shared/api/generated";
import { ApiError } from "@/shared/lib/error/api.error";
import { notificationManager } from "@/shared/lib/notifications/notifications";

export function useChangePassword(accessToken: string) {
  const { mutate: changePassword, isPending } = useAuthControllerChangePassword(
    {
      request: {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
      mutation: {
        onSuccess: () => {
          notificationManager.success(
            "Password Updated",
            "Your password was successfully updated.",
          );
        },

        onError: (error: Error) => {
          const appError = new ApiError(
            new Error(error.message || "Failed to update password."),
          );

          notificationManager.error(
            "Password Update Failed",
            appError.displayMessage,
          );
        },
      },
    },
  );

  return { changePassword, isPending };
}
