"use client";

import { useMutation } from "@tanstack/react-query";
import { mediaRepository } from "@/entities/media/api/media.repository";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { ApiError } from "@/shared/lib/error/api.error";

type UpdateAvatarVariables = {
  file: File;
  token: string;
};

export const useUpdateAvatar = () => {
  return useMutation({
    mutationFn: async ({ file, token }: UpdateAvatarVariables) => {
      /** Step 1: Upload image */
      const uploadResponse = await mediaRepository.upload(file, token);

      const mediaId = uploadResponse.data.id;

      /** Set uploaded image as avatar */
      const updateResponse = await mediaRepository.updateAvatar(
        { mediaId },
        token,
      );

      return updateResponse;
    },

    onSuccess: () => {
      notificationManager.success("Avatar updated successfully.");
    },

    onError: (error) => {
      if (error instanceof ApiError) {
        notificationManager.error(error.message);
      } else {
        notificationManager.error("Failed to update avatar.");
      }
    },
  });
};
