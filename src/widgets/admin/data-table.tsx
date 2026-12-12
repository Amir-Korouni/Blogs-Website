"use client";

import { Button } from "@/shared/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";
import { Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../../shared/ui/alert-dialog";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { usePostsControllerDeletePost } from "@/shared/api/generated";
import { ApiError } from "@/shared/lib/error/api.error";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { useInfinitePostsAdmin } from "@/features/posts-feed/infinite-posts/Hooks/use-infinite-posts.admin";
import { PostsControllerGetAllPostsForAdminStatus } from "@/shared/api/generated/models";
import InfiniteScrollTrigger from "@/entities/post/ui/InfiniteScrollTrigger";

type PostTableProps = {
  query?: string;
  status?: PostsControllerGetAllPostsForAdminStatus;
  accessToken: string | undefined;
};

export function DataTable({ query, status, accessToken }: PostTableProps) {
  const queryClient = useQueryClient();

  const [open, setOpen] = useState<boolean>(false);

  const { mutate: deletePost, isPending } = usePostsControllerDeletePost({
    request: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },

    mutation: {
      onSuccess: () => {
        notificationManager.success(
          "Post Deleted",
          "Post successfully deleted.",
        );


        queryClient.invalidateQueries({
          queryKey: ["/posts"],
        });
      },

      onError: (error: Error) => {
        const appError = new ApiError(
          new Error(error.message ?? "Delete Post failed."),
        );

        notificationManager.error(
          "Delete Post Failed",
          appError.displayMessage,
        );
      },
    },
  });

  const { data, error, hasNextPage, fetchNextPage, isFetchingNextPage } =
    useInfinitePostsAdmin({
      query: query,
      status: status,
      accessToken: accessToken,
    });
  const response = data?.pages.flatMap((page) => page.items) ?? [];
  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (error) {
    const appError = new ApiError(
      new Error(error.message ?? "Delete Post failed."),
    );

    notificationManager.error("Delete Post Failed", appError.displayMessage);
    return <p>Something went wrong: {error.message}</p>;
  }

  if (isPending) {
    return <p>Loading posts...</p>;
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="overflow-hidden rounded-lg border">
        <Table className="min-w-[700px] man-h-[900px]">
          <TableHeader>
            <TableRow>
              <TableHead className="text-center">Id</TableHead>
              <TableHead className="w-[35%] text-center">Title</TableHead>
              <TableHead className="text-center">Category</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-center">Published At</TableHead>
              <TableHead className="text-right ">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {response.map((post) => (
              <TableRow key={post.id} className="text-center">
                <TableCell>{post.id}</TableCell>

                <TableCell className="max-w-[260px] truncate font-medium">
                  {post.title}
                </TableCell>

                <TableCell>{post.category.name}</TableCell>

                <TableCell>{post.status}</TableCell>

                <TableCell>
                  <time dateTime={post.createdAt}>
                    {new Date(post.createdAt).toLocaleDateString()}
                  </time>
                </TableCell>

                <TableCell>
                  <div className="flex justify-end gap-2">
                    <Link href={`/admin/posts/${post.id}/edit`}>
                      <Button
                        variant="outline"
                        size="icon"
                        aria-label={`Edit ${post.title}`}
                      >
                        <Pencil className="size-4" />
                      </Button>
                    </Link>

                    <AlertDialog open={open} onOpenChange={setOpen}>
                      <AlertDialogTrigger
                        render={
                          <Button
                            variant="outline"
                            size="icon"
                            aria-label={`Delete ${post.title}`}
                          />
                        }
                      >
                        <Trash2 className="size-4 text-destructive" />
                      </AlertDialogTrigger>

                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete this post?</AlertDialogTitle>

                          <AlertDialogDescription>
                            Are you sure you want to delete
                            <strong> {post.title}</strong>? This action cannot
                            be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>

                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>

                          <AlertDialogAction
                            disabled={isPending}
                            onClick={() =>
                              deletePost(
                                { id: Number(post.id) },
                                {
                                  onSuccess: () => {
                                    setOpen(false);
                                  },
                                },
                              )
                            }
                          >
                            {isPending ? "Deleting..." : "Delete"}
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </TableCell>
              </TableRow>
            ))}

            {response.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="h-24 text-center text-muted-foreground"
                >
                  No posts found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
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
      </div>
    </div>
  );
}
