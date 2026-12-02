import { Media, PostStatus } from "@/shared/Types/general.type";

export type CreatePost = {
  title: string;
  content: string;
  excerpt: string;
  status: PostStatus;
  coverMedia: Media | null;
  categoryId: number;
  tagIds: number[];
  coverMediaId: number;
};
