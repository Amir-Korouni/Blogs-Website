"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { postsControllerUpdatePost } from "@/shared/api/generated";
import { mediaRepository } from "@/entities/media/api/media.repository";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { ApiError } from "@/shared/lib/error/api.error";

import type { UpdatePostValues } from "../model/update-post.schema";

type UpdatePostVariables = {
  id: number;
  data: UpdatePostValues;
  accessToken: string;
  coverFile?: File | null;
  defaultCoverFile?: File;
};

export const useUpdatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
      accessToken,
      coverFile,
      defaultCoverFile,
    }: UpdatePostVariables) => {
      let coverMediaId = data.coverMediaId;

      // 1. Upload selected cover or default cover
      const fileToUpload =
        coverFile ?? (!coverMediaId ? defaultCoverFile : null);

      if (fileToUpload) {
        const uploadedMedia = await mediaRepository.upload(
          fileToUpload,
          accessToken,
        );

        coverMediaId = uploadedMedia.data?.id;

        if (!Number.isInteger(coverMediaId) || coverMediaId! <= 0) {
          throw new Error("Invalid uploaded media ID.");
        }
      }

      // 2. Update post
      return postsControllerUpdatePost(
        id,
        {
          ...data,
          coverMediaId,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );
    },

    onSuccess: () => {
      notificationManager.success("Post Updated", "Post successfully updated.");

      queryClient.invalidateQueries({
        queryKey: ["/posts"],
      });
    },

    onError: (error: Error) => {
      const appError = new ApiError(
        new Error(error.message ?? "Update Post failed."),
      );

      notificationManager.error("Update Post Failed", appError.displayMessage);
    },
  });
};
