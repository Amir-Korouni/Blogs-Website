"use client";

import { useUsersControllerUpdateUser } from "@/shared/api/generated";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { ApiError } from "@/shared/lib/error/api.error";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

type UseEditProfileProps = {
  userId: number;
  accessToken: string;
};

export function useEditProfile({ userId, accessToken }: UseEditProfileProps) {
  const queryClient = useQueryClient();

  const [isOpen, setOpen] = useState<boolean>(false);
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
    },{onSuccess:()=>{
      setOpen(false)
    }});
  }

  return {
    updateProfile,
    isPending,
    setOpen,
    isOpen
  };
}
