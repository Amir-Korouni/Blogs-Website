import Link from "next/link";
import { ArrowUpRight, LayoutDashboard, Sparkles } from "lucide-react";

type DashboardType = {
  user: string | undefined | null;
};

const DashboardHeader = ({ user }: DashboardType) => {
  return (
    <header className="relative w-full overflow-hidden border-b border-border bg-[var(--latest-section)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-primary/15 blur-[100px]"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col justify-between gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:flex-row lg:items-center lg:px-8">
        <div className="flex flex-col gap-4">
          <div className="flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
            <Sparkles size={14} />
            PERSONAL WORKSPACE
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <LayoutDashboard size={28} className="text-primary" />

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                Dashboard
              </h1>
            </div>

            <h2 className="text-base font-medium sm:text-lg">
              Welcome back, <span className="text-primary">{user}</span>! 👋
            </h2>
          </div>
        </div>

        <div className="flex items-center lg:justify-end">
          <Link
            href="/"
            className="
              group
              inline-flex
              items-center
              gap-3
              rounded-xl
              border
              border-border
              bg-background/60
              px-5
              py-3
              text-sm
              font-semibold
              transition-all
              duration-300
              hover:border-primary
              hover:bg-primary
              hover:text-primary-foreground
            "
          >
            Visit DEVLOG
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
