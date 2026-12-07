import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import type { Posts, User } from "@/shared/Types/general.type";
import { Heart, Bookmark, UserRound } from "lucide-react";
import Image from "next/image";

type PostCardProps = {
  post: Posts;
  user?: User;
};

const PostCard = ({ post }: PostCardProps) => {
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(post.createdAt));

  console.log("Author:", post.author);
  console.log("Avatar:", post.author.avatarMedia);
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
                <span className="text-sm font-bold text-white">
                  {post.author?.username.charAt(0).toUpperCase() || (
                    <UserRound size={20} />
                  )}
                </span>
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
          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-label="Like post"
            className="gap-2 text-muted-foreground hover:text-red-500"
          >
            <Heart size={17} />
            <span className="text-xs">Like</span>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-label="Bookmark post"
            className="gap-2 text-muted-foreground hover:text-primary"
          >
            <Bookmark size={17} />
            <span className="text-xs">Save</span>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default PostCard;
