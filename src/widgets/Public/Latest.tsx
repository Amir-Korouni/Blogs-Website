import PostCard from "@/entities/post/ui/PostCard";
import { Button } from "@/shared/ui/button";
import { navLinks } from "@/shared/config/navigation.config";
import { Posts } from "@/shared/Types/general.type";
import Link from "next/link";

type LatestSectionProps = {
  posts: Posts[];
};

const LatestSection = ({ posts }: LatestSectionProps) => {
  const latestPosts = posts.slice(0, 6);

  return (
    <section className="w-full min-h-screen border-t border-border bg-[var(--latest-section)] px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
        <div className="flex w-full flex-col items-center gap-3">
          <div className="flex w-full items-center justify-center gap-5">
            <span className="h-px flex-1 bg-border" />

            <h2 className="shrink-0 text-center text-2xl font-bold tracking-tight sm:text-3xl">
              Latest Posts
            </h2>

            <span className="h-px flex-1 bg-border" />
          </div>

          <p className="text-center text-sm text-muted-foreground sm:text-base">
            Fresh ideas, stories, and insights from DEVLOG.
          </p>
        </div>

        {latestPosts.length > 0 ? (
          <div
            className="
              grid
              w-full
              grid-cols-1
              items-stretch
              gap-5
              sm:grid-cols-2
              lg:grid-cols-3
              lg:gap-6
            "
          >
            {latestPosts.map((post) => (
              <div
                key={post.id}
                className="
                  group
                  min-w-0
                  w-full
                  h-full
                  transition-transform
                  duration-300
                  hover:-translate-y-1
                "
              >
                <PostCard post={post} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-xl border border-border bg-card/50 p-8 text-center">
            <div className="text-4xl opacity-60">✦</div>

            <h3 className="text-lg font-semibold">No posts available yet</h3>

            <p className="max-w-md text-sm text-muted-foreground">
              There are no published articles at the moment. Come back later to
              discover something new!
            </p>
          </div>
        )}

        <div className="flex w-full items-center justify-center pt-2">
          <Link href={navLinks[1].href}>
            <Button
              size="lg"
              aria-label="Explore all posts"
              className="
                h-12
                cursor-pointer
                rounded-lg
                bg-[var(--primary)]
                px-8
                text-sm
                font-semibold
                transition-all
                duration-300
                hover:opacity-90
                sm:text-base
              "
            >
              View All {navLinks[1].name}
              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LatestSection;
