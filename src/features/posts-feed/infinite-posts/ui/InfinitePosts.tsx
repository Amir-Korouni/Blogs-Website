"use client";

import { useCallback } from "react";
import { useSearchParams } from "next/navigation";

import InfiniteScrollTrigger from "@/entities/post/ui/InfiniteScrollTrigger";
import PostCard from "@/entities/post/ui/PostCard";
import { useInfinitePosts } from "../Hooks/use-infinite-posts";

export default function InfinitePosts() {
  const searchParams = useSearchParams();

  const search = searchParams.get("query") ?? undefined;
  const categoryValue = searchParams.get("categoryId");
  const authorValue = searchParams.get("authorId");

  const parsedCategoryId = Number(categoryValue);
  const paresedAuthorId = Number(authorValue);

  const categoryId =
    categoryValue && Number.isInteger(parsedCategoryId) && parsedCategoryId > 0
      ? parsedCategoryId
      : undefined;

  const authorId =
    authorValue && Number.isInteger(paresedAuthorId) && paresedAuthorId > 0
      ? paresedAuthorId
      : undefined;
  const {
    data,
    isPending,
    isError,
    error,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useInfinitePosts({
    search,
    categoryId,
    authorId,
  });

  const posts = data?.pages.flatMap((page) => page.items) ?? [];

  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (isPending) {
    return <p>Loading posts...</p>;
  }

  if (isError) {
    return <p>Something went wrong: {error.message}</p>;
  }

  return (
    <section className="w-full h-auto flex flex-col justify-center items-center">
      <div
        className="
          w-full  
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-4
          gap-6
          xl:gap-8
          justify-items-center
        "
      >
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {hasNextPage && (
        <InfiniteScrollTrigger
          onIntersect={loadMore}
          enabled={!isFetchingNextPage}
        />
      )}

      {isFetchingNextPage && (
        <p className="py-6 text-center">Loading more posts...</p>
      )}

      {!hasNextPage && (
        <p className="py-6 text-center">All posts have been loaded.</p>
      )}
    </section>
  );
}
