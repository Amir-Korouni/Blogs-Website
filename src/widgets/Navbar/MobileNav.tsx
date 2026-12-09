"use client";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/shared/ui/sheet";
import ThemeToggle from "@/shared/ui/ThemeToggle";
import { navLinks, signInUp } from "@/shared/config/navigation.config";
import { ArrowUpRight, Menu, UserRound } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";

const MobileNav = () => {
  const { data: session, status } = useSession();

  const user = session?.user;

  const dashboardHref = user?.role === "admin" ? "/admin" : "/dashboard";

  return (
    <section className="flex h-full w-full items-center justify-between bg-background px-5 text-foreground lg:hidden">
      {/* Logo */}
      <Link href="/" className="text-xl font-bold tracking-tight">
        DEVLOG<span className="text-primary">.</span>
      </Link>

      <Sheet>
        {/* Menu Trigger */}
        <SheetTrigger
          aria-label="Open navigation menu"
          className="flex size-10 items-center justify-center rounded-lg border border-border bg-card transition-colors hover:bg-accent"
        >
          <Menu size={21} />
        </SheetTrigger>

        <SheetContent
          side="right"
          className="flex w-[85vw] max-w-sm flex-col border-l border-border bg-background p-0 text-foreground"
        >
          {/* Sidebar Header */}
          <div className="border-b border-border px-6 py-6">
            <Link href="/" className="text-2xl font-bold tracking-tight">
              DEVLOG
            </Link>

            <p className="mt-2 text-xs text-muted-foreground">
              Explore ideas. Share knowledge.
            </p>
          </div>

          <nav className="flex-1 px-6 py-8">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Navigation
            </p>

            <ul className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <SheetClose >
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:bg-accent hover:text-primary"
                    >
                      {item.name}

                      <ArrowUpRight
                        size={16}
                        className="text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      />
                    </Link>
                  </SheetClose>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-border px-6 py-6">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-sm font-medium">Appearance</span>
              <ThemeToggle />
            </div>

            {status === "authenticated" && user && (
              <SheetClose >
                <Link
                  href={dashboardHref}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 transition-colors hover:border-primary/50 hover:bg-accent"
                >
                  {/* Avatar */}
                  <div className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-primary/40 bg-primary/10">
                    {user.image ? (
                      <Image
                        src={user.image}
                        alt={user.name || "User"}
                        fill
                        sizes="44px"
                        className="object-cover"
                        unoptimized
                      />
                    ) : (
                      <span className="text-sm font-bold text-primary">
                        {user.name?.charAt(0).toUpperCase() || (
                          <UserRound size={20} />
                        )}
                      </span>
                    )}
                  </div>

                  {/* User Info */}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">
                      {user.name || "User"}
                    </p>

                    <p className="mt-0.5 text-xs capitalize text-muted-foreground">
                      {user.role || "Member"}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-muted-foreground"
                  />
                </Link>
              </SheetClose>
            )}

            {/* Guest */}
            {status === "unauthenticated" && (
              <SheetClose >
                <Link
                  href={signInUp.Signin.href}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  {signInUp.Signin.name}
                  <ArrowUpRight size={17} />
                </Link>
              </SheetClose>
            )}

            {status === "loading" && (
              <div className="h-16 animate-pulse rounded-xl bg-muted" />
            )}
          </div>
        </SheetContent>
      </Sheet>
    </section>
  );
};

export default MobileNav;
