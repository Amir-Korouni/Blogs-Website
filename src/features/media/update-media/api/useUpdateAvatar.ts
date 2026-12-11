import { useMutation } from "@tanstack/react-query";
import { mediaRepository } from "@/entities/media/api/media.repository";
import { MediaIdModel } from "@/shared/api/generated/models";

export const useUpdateAvatar = () => {
  return useMutation({
    mutationFn: ({ mediaId, token }: { mediaId: number; token: string | undefined }) =>
      mediaRepository.updateAvatar({ mediaId } as MediaIdModel, token!),
  });
};
