"use client";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import type { Posts } from "@/shared/Types/general.type";
import { Edit } from "lucide-react";
import Image from "next/image";
import { usePostsControllerDeletePost } from "@/shared/api/generated";
import { notificationManager } from "@/shared/lib/notifications/notifications";
import { useQueryClient } from "@tanstack/react-query";
import { ApiError } from "@/shared/lib/error/api.error";
import { AlertDialogAction } from "@/shared/ui/alert-dialog";
import { useSession } from "next-auth/react";

type PostCardProps = {
  post: Posts;
  accessToken?: string;
};

const PostCardDashboard = ({ post }: PostCardProps) => {
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(post.createdAt));
  const { data: session } = useSession();

  const queryClient = useQueryClient();

  const { mutate: deletePost, isPending } = usePostsControllerDeletePost({
    request: {
      headers: {
        Authorization: `Bearer ${session?.user.accessToken}`,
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

  return (
    <Card className="w-full min-w-0 h-[600px] group flex flex-col overflow-hidden bg-card text-foreground rounded-xl border border-border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="group/image relative w-full aspect-video overflow-hidden">
        {post.coverMedia?.id ? (
          <Image
            src={`http://localhost:3002/media/${post.coverMedia.id}/access`}
            alt={post.title}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover/image:scale-105"
          />
        ) : (
          <Image
            src="/images/post-placeholder.jpg"
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover"
          />
        )}

        <Link
          href={`/categories/${post.category.slug}`}
          className="absolute left-4 top-4 z-10 rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-primary"
        >
          {post.category.name}
        </Link>
      </div>

      <CardHeader className="space-y-3 p-5 pb-2">
        <CardTitle className="line-clamp-2 text-lg font-bold leading-snug">
          <Link
            href={`/posts/${post.id}`}
            className="transition-colors duration-200 hover:text-primary"
          >
            {post.title}
          </Link>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4 px-5 py-3">
        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-3">
          {post.tags.map((tag) => (
            <Link
              key={tag.id}
              href={`/tags/${tag.name}`}
              className="rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground transition-all duration-200 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
            >
              #{tag.name}
            </Link>
          ))}
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-4 border-t border-border px-5 py-4">
        <div className="flex w-full items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-border bg-primary/15">
              {post.author.avatarMedia?.id ? (
                <Image
                  src={`http://localhost:3002/media/${post.author.avatarMedia.id}/access`}
                  alt={post.author.username}
                  fill
                  unoptimized
                  sizes="40px"
                  className="object-cover"
                />
              ) : (
                <span>{post.author.username.charAt(0).toUpperCase()}</span>
              )}
            </div>

            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="truncate text-sm font-semibold">
                {post.author.username}
              </span>

              <span className="text-xs text-muted-foreground">Author</span>
            </div>
          </div>
          <time
            dateTime={post.createdAt}
            className="shrink-0 text-xs text-muted-foreground"
          >
            {formattedDate}
          </time>
        </div>

        <div className="flex w-full items-center justify-between">
          <Link
            href={`/dashboard/${post.id}/edit`}
            type="button"
            aria-label="Like post"
            className="gap-2 text-muted-foreground hover:text-green-500"
          >
            <Edit size={17} />
            <span className="text-xs">Edit Posts</span>
          </Link>
          <AlertDialogAction
            disabled={isPending}
            onClick={() => deletePost({ id: Number(post.id) })}
          >
            {isPending ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </div>
      </CardFooter>
    </Card>
  );
};

export default PostCardDashboard;
