"use client";

import { useUsersControllerUpdateUser } from "@/shared/api/generated";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { ApiError } from "@/shared/lib/error/api.error";
import { useQueryClient } from "@tanstack/react-query";

type UseEditProfileProps = {
  userId: number;
  accessToken: string;
};

export function useEditProfile({ userId, accessToken }: UseEditProfileProps) {
  const queryClient = useQueryClient();

  const { mutate: editProfile, isPending } = useUsersControllerUpdateUser({
    request: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
    mutation: {
      onSuccess: () => {
        notificationManager.success(
          "Profile Updated",
          "Your profile was successfully updated.",
        );

        queryClient.invalidateQueries({
          queryKey: ["/users"],
        });
      },

      onError: (error: Error) => {
        const appError = new ApiError(
          new Error(error.message || "Failed to update profile."),
        );

        notificationManager.error(
          "Profile Update Failed",
          appError.displayMessage,
        );
      },
    },
  });

  function updateProfile(data: { username: string; email: string }) {
    editProfile({
      id: userId,
      data,
    });
  }

  return {
    updateProfile,
    isPending,
  };
}
