import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import type { Posts } from "@/shared/Types/general.type";
import { Heart, Bookmark } from "lucide-react";

type PostCardProps = {
  post: Posts;
};

// Temporary image until the backend provides post images.
const PLACEHOLDER_IMAGE =
"https://avatar.vercel.sh/shadcn1"
const PostCard = ({ post }: PostCardProps) => {
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(post.createdAt));

  return (
    <Card className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl">
      {/* Cover Image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <img
          src={PLACEHOLDER_IMAGE}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <Link
          href={`/categories/${post.category.slug}`}
          className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-primary"
        >
          {post.category.name}
        </Link>
      </div>

      <CardHeader className="space-y-3 p-5 pb-2">
        <CardTitle className="text-lg font-bold leading-snug">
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

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {post.tags.map((tag) => (
            <span
              key={tag.id}
              className="rounded-md border border-primary/20 bg-primary/10 px-2.5 py-1 text-xs text-primary"
            >
              #{tag.name}
            </span>
          ))}
        </div>
      </CardContent>

      {/* Author and Actions */}
      <CardFooter className="flex flex-col gap-4 border-t border-border px-5 py-4">
        <div className="flex w-full items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
              {post.author.username.charAt(0).toUpperCase()}
            </div>

            <span className="truncate text-sm font-medium">
              {post.author.username}
            </span>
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
