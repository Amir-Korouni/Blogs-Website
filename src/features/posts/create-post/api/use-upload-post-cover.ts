"use client";

import { useMutation } from "@tanstack/react-query";
import { mediaRepository } from "@/entities/media/api/media.repository";

type UploadPostCoverParams = {
  file: File;
  accessToken: string;
};

export const useUploadPostCover = () => {
  return useMutation({
    mutationFn: ({ file, accessToken }: UploadPostCoverParams) =>
      mediaRepository.upload(file, accessToken),
  });
};
