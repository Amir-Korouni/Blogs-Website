import { apiClient } from "@/shared/api/client.service";
import { mediaControllerRemove } from "@/shared/api/generated";

import type { MediaIdModel } from "@/shared/api/generated/models";

export const mediaRepository = {
  upload: (file: File, token: string) => {
    const formData = new FormData();
    formData.append("file", file);

    return apiClient.post("/media/upload", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  updateAvatar: (data: MediaIdModel, token: string) =>
    apiClient.patch("/media/avatar", data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }),
  remove: (id: number) => mediaControllerRemove(id),
};
