"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useUsersControllerUpdateUser } from "@/shared/api/generated";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { ApiError } from "@/shared/lib/error/api.error";

type UseEditUserProps = {
  accessToken: string;
};

export const useEditUser = ({ accessToken }: UseEditUserProps) => {
  const queryClient = useQueryClient();

  return useUsersControllerUpdateUser({
    request: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
    mutation: {
      onSuccess() {
        notificationManager.success(
          "User was Updated",
          "User was successfully Updated.",
        );

        queryClient.invalidateQueries({
          queryKey: ["/users"],
        });
      },

      onError(error: Error) {
        const appError = new ApiError(
          new Error(error.message ?? "Update User failed."),
        );

        notificationManager.error(
          "Update User Failed",
          appError.displayMessage,
        );
      },
    },
  });
};
