import { useInfiniteQuery } from "@tanstack/react-query";
import { postsControllerGetPosts } from "@/shared/api/generated";

type InfinitePostsParams = {
  search?: string;
  categoryId?: number;
  authorId?: number;
};

export function useInfinitePosts(params: InfinitePostsParams) {
  return useInfiniteQuery({
    queryKey: ["posts", "infinite", params],

    initialPageParam: 0,

    queryFn: ({ pageParam }) =>
      postsControllerGetPosts({
        ...params,
        skip: pageParam,
      }),

    getNextPageParam: (lastPage) => {
      if (!lastPage.hasMore) return undefined;

      return lastPage.nextSkip;
    },
  });
}
