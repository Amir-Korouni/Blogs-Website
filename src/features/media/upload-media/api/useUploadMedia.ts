"use client";

import { useMutation } from "@tanstack/react-query";
import { mediaRepository } from "@/entities/media/api/media.repository";

export const useUploadMedia = () =>
  useMutation({
    mutationFn: ({ file, token }: { file: File; token: string | undefined }) =>
      mediaRepository.upload(file, token!),
  });
