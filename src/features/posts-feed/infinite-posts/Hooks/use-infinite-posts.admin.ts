import { postsControllerGetAllPostsForAdmin } from "@/shared/api/generated";
import { PostsControllerGetAllPostsForAdminStatus } from "@/shared/api/generated/models";
import { useInfiniteQuery } from "@tanstack/react-query";

type InfinitePostsParams = {
  query?: string | undefined;
  status?: PostsControllerGetAllPostsForAdminStatus;
  accessToken?: string;
};

export function useInfinitePostsAdmin({
  query,
  status,
  accessToken,
}: InfinitePostsParams) {
  return useInfiniteQuery({
    queryKey: ["posts", "infinite", { query, status }],

    initialPageParam: 0,

    queryFn: ({ pageParam }) =>
      postsControllerGetAllPostsForAdmin(
        {
          search: query,
          status,
          skip: pageParam,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      ),

    getNextPageParam: (lastPage) => {
      if (!lastPage.hasMore) return undefined;

      return lastPage.nextSkip;
    },

    enabled: !!accessToken,
  });
}
