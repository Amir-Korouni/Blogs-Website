// "use client";

// import { useInfiniteQuery } from "@tanstack/react-query";
// import { postsControllerGetPosts } from "../api/generated";
// import { Posts } from "../Types/general.type";

// type PostsPage = {
//   data: Posts[];
//   next?: number;
// };

// type InfinitePostsParams = {
//   search?: string;
//   categoryId?: number;
// };

// /**
//  * @version 1.0.0
//  * @description This function use useInfiniteQuery from TanStack. We define queryKey for save these things to Cache of TanStack Query. queryFn is a function that we save with queryKey. function get pageParam as a argument and call getPostPage with 2(pageParam, 3) argument. getNextPageParam has a result of queryFn. This function says if lastPage exist & if next page is not undefined, i return next page.
//  * @returns If lastpage.data.next was not undefined, next Page was returned.
//  */
// export function useInfinitePosts({
//   search,
//   categoryId,
// }: InfinitePostsParams = {}) {
//   return useInfiniteQuery({
//     // Cache is separated by search and category.
//     queryKey: ["posts", "infinite", search, categoryId],

//     // First request starts at page 1.
//     initialPageParam: 1,

//     // This function runs for the first page AND subsequent pages.
//     queryFn: async ({ pageParam }) => {
//       const response = await postsControllerGetPosts({
//         search,
//         categoryId,
//         page: pageParam,
//       });

//       // Normalize the Axios response to the response body.
//       return response.data as PostsPage;
//     },

//     // TanStack Query calls this after each successful request.
//     // The returned value becomes the next query's pageParam.
//     getNextPageParam: (lastPage) => {
//       return lastPage.next ?? undefined;
//     },
//   });
// }

// export function useInfiniteCategory(categoryId: number | undefined) {
//   return useInfiniteQuery({
//     queryKey: ["posts", "infinite", "category", categoryId],

//     queryFn: () =>
//       postsControllerGetPosts({
//         categoryId,
//       }),

//     initialPageParam: 1,

//     getNextPageParam: (lastPage) => {

//       return lastPage.data?.next ?? undefined;
//     },
//   });
// }

// export function useInfiniteTags(slug: string) {
//   return useInfiniteQuery({
//     queryKey: ["tags", "infinite", "tags", slug],
//     queryFn: ({ pageParam }) => getPostsByTag(slug, pageParam, 3),

//     initialPageParam: 1,

//     getNextPageParam: (lastPage) => {
//       return lastPage.next ?? undefined;
//     },
//   });
// }
