import { Button } from "@/shared/ui/button";
import { navLinks } from "@/shared/config/navigation.config";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background px-5 py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "130px 130px",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[35%] h-72 w-72 -translate-x-1/2 rounded-full bg-[#164E63] opacity-30 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-[22%] hidden rotate-[-15deg] rounded-full border border-border bg-card/80 px-5 py-2 text-sm text-foreground/80 shadow-lg lg:block"
      >
        ✦ Creative Flow
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-[23%] hidden rotate-[12deg] rounded-full border border-border bg-card/80 px-5 py-2 text-sm text-foreground/80 shadow-lg lg:block"
      >
        ✦ Developer Experience
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[15%] top-[48%] hidden rotate-[-12deg] rounded-full border border-border bg-card/80 px-5 py-2 text-sm text-foreground/80 shadow-lg lg:block"
      >
        ✦ Clean Architecture
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[14%] top-[52%] hidden rotate-[10deg] rounded-full border border-border bg-card/80 px-5 py-2 text-sm text-foreground/80 shadow-lg lg:block"
      >
        ✦ Modern Technologies
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[5%] top-[63%] hidden w-64 rotate-[-9deg] rounded-xl border border-border bg-card p-5 shadow-2xl transition-transform duration-500 hover:rotate-0 xl:block"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            Software Engineering
          </span>
          <span className="text-muted-foreground">•••</span>
        </div>

        <h3 className="text-lg font-bold leading-tight">
          Understanding Clean Architecture
        </h3>

        <div className="mt-4 flex items-center justify-between">
          <span className="rounded-md bg-primary/15 px-2 py-1 text-xs text-primary">
            Architecture
          </span>
          <span className="text-xs text-muted-foreground">8 min read</span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[5%] top-[61%] hidden w-64 rotate-[9deg] rounded-xl border border-border bg-card p-5 shadow-2xl transition-transform duration-500 hover:rotate-0 xl:block"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Web Development</span>
          <span className="text-muted-foreground">•••</span>
        </div>

        <h3 className="text-lg font-bold leading-tight">
          Building Scalable Applications with Next.js
        </h3>

        <div className="mt-4 flex items-center justify-between">
          <span className="rounded-md bg-primary/15 px-2 py-1 text-xs text-primary">
            Next.js
          </span>
          <span className="text-xs text-muted-foreground">12 min read</span>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-sm font-semibold text-primary">
          <span>✦</span>
          DEVLOG BLOGS
          <span>✦</span>
        </div>

        <div className="space-y-5">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            SHARE KNOWLEDGE.
            <br />
            <span className="text-primary">BUILD BETTER SOFTWARE.</span>
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base md:text-lg">
            DEVLOG is a place where developers share experiences, solve
            problems, and learn modern technologies. Discover ideas, explore
            articles, and share your knowledge.
          </p>
        </div>

        <form
          action={navLinks[1].href}
          method="GET"
          className="flex w-full max-w-xl items-center gap-3"
        >
          <div className="flex h-14 flex-1 items-center gap-3 rounded-full border border-border bg-card/80 px-5 shadow-lg backdrop-blur-md transition-all focus-within:border-primary">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0 text-muted-foreground"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>

            <input
              type="search"
              name="q"
              placeholder="Search articles..."
              aria-label="Search articles"
              className="h-full w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>

          <Button
            type="submit"
            size="icon"
            aria-label="Search"
            className="h-14 w-14 shrink-0 rounded-full bg-[var(--primary)] text-xl"
          >
            →
          </Button>
        </form>

        <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href={navLinks[1].href}>
            <Button
              size="lg"
              className="h-12 w-48 cursor-pointer rounded-lg bg-[var(--primary)] px-6"
            >
              Explore Articles
            </Button>
          </Link>

          <Link href="/dashboard">
            <Button
              size="lg"
              variant="outline"
              className="h-12 w-48 cursor-pointer rounded-lg px-6"
            >
              Start Writing
            </Button>
          </Link>
        </div>

        <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground sm:text-sm">
          <div className="flex -space-x-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-primary text-xs font-bold text-primary-foreground">
              D
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-cyan-700 text-xs font-bold text-white">
              C
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-amber-600 text-xs font-bold text-white">
              A
            </span>
          </div>

          <span>A community built around learning and sharing.</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
