import {
  mediaControllerRemove,
  mediaControllerUpdateAvatar,
  mediaControllerUpload,
} from "@/shared/api/generated";
import {
  MediaControllerUploadBody,
  MediaIdModel,
} from "@/shared/api/generated/models";

export const mediaRepository = {
  upload: (data: MediaControllerUploadBody) => mediaControllerUpload(data),

  updateAvatar: (data: MediaIdModel) => mediaControllerUpdateAvatar(data),

  remove: (id: number) => mediaControllerRemove(id),
};
