"use client";

import { useMutation } from "@tanstack/react-query";
import { mediaRepository } from "@/entities/media/api/media.repository";

export const useUpdateAvatar = () => {
  return useMutation({
    mutationFn: mediaRepository.updateAvatar,
  });
};
