export type AvatarMedia = {
  id: number;
  filename?: string;
  path?: string;
};

export type UpdateAvatarParams = {
  file: File;
  token: string;
};
