"use client";

import { useMutation } from "@tanstack/react-query";
import { postsControllerCreatePost } from "@/shared/api/generated";
import type { CreatePostValues } from "../model/create-post.schema";

type CreatePostMutationParams = {
  data: CreatePostValues;
  accessToken: string;
};

export const useCreatePost = () => {
  return useMutation({
    mutationFn: ({ data, accessToken }: CreatePostMutationParams) =>
      postsControllerCreatePost(data, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }),
  });
};
