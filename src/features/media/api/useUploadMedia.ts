"use client";

import { useMutation } from "@tanstack/react-query";
import { mediaRepository } from "@/entities/media/api/media.repository";

export const useUploadMedia = () => {
  return useMutation({
    mutationFn: ({ file, token }: { file: File; token: string }) =>
      mediaRepository.upload(
        { file },
        // {
        //   headers: {
        //     Authorization: `Bearer ${token}`,
        //   },
        // }
      ),
  });
};
