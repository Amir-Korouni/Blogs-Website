import Search from "@/features/search/search-posts/Search";
import { Metadata } from "next";
import ExploreByTopic from "@/features/topics/explore-by-topic/ui/ExploreByTopic";
import InfinitePosts from "@/features/posts-feed/infinite-posts/ui/InfinitePosts";

export const metadata: Metadata = {
  title: "Posts | DEVLOG",
  description:
    "Explore articles and experiences from developers around the world.",
};

const Page = async () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="relative overflow-hidden bg-transparent">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />

        <div className="relative mx-auto max-w-[1440px] px-5 pb-12 pt-20 sm:px-8 sm:pb-16 sm:pt-28 lg:px-12">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              The DEVLOG Journal
            </span>
          </div>

          <div className="mb-10">
            <h1 className="max-w-5xl text-[clamp(3.5rem,5vw,5rem)] font-bold leading-[0.95] tracking-[-0.065em]">
              Explore the
              <br />
              <span className="text-primary">DEVLOG</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              Discover articles, ideas, and experiences from developers around
              the world. Learn something new and share what you know.
            </p>
          </div>

          <div className="max-w-8xl">
            <div className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Find something interesting
            </div>

            <div className="rounded-xl border border-border bg-background/60 p-2 shadow-lg shadow-black/5 backdrop-blur-sm">
              <Search />
            </div>
          </div>

          <ExploreByTopic />
        </div>

        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="h-px w-full bg-border" />
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-[1440px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Keep Exploring
              </span>

              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                All Articles
                <span className="ml-3 text-muted-foreground">.</span>
              </h2>
            </div>

            <p className="text-sm text-muted-foreground">
              Ideas worth reading. Knowledge worth sharing.
            </p>
          </div>
          <InfinitePosts />
        </div>
      </section>
    </main>
  );
};

export default Page;
