"use client";

import Link from "next/link";
import Image from "next/image";

import ThemeToggle from "@/shared/ui/ThemeToggle";
import NavLinks from "./Navlinks";
import MobileNav from "./MobileNav";

import { signInUp } from "@/shared/config/navigation.config";
import { useSession } from "next-auth/react";
import { useScrolled } from "@/shared/hooks/useScrolled";

import { ArrowUpRight, UserRound } from "lucide-react";

const Navbar = () => {
  const scrolled = useScrolled(400);
  const { data: session, status } = useSession();

  const user = session?.user;

  const dashboardHref = user?.role === "admin" ? "/admin" : "/dashboard";

  return (
    <nav
      className={`
        sticky top-0 z-50
        h-[76px] w-full
        border-b border-border/50
        transition-all duration-300
        ${
          scrolled
            ? "bg-background/70 shadow-lg shadow-black/5 backdrop-blur-xl"
            : "bg-background"
        }
      `}
    >
      <section className="mx-auto hidden h-full max-w-[1440px] items-center justify-between px-8 lg:flex xl:px-12">
        <Link
          href="/"
          className="shrink-0 text-2xl font-bold tracking-tight text-foreground transition-opacity hover:opacity-80"
        >
          DEVLOG<span className="text-primary">.</span>
        </Link>

        <div className="flex flex-1 justify-center">
          <NavLinks />
        </div>

        <div className="flex shrink-0 items-center gap-5">
          {!user && status === "unauthenticated" && (
            <Link
              href={signInUp.Signin.href}
              className="
                flex h-10 items-center gap-2
                rounded-lg bg-primary px-5
                text-sm font-semibold
                text-primary-foreground
                transition-all duration-200
                hover:opacity-90
              "
            >
              {signInUp.Signin.name}
              <ArrowUpRight size={16} />
            </Link>
          )}

          {status === "loading" && (
            <div className="h-10 w-24 animate-pulse rounded-lg bg-muted" />
          )}

          {user && (
            <Link
              href={dashboardHref}
              className="
                group flex items-center gap-3
                rounded-xl border border-border
                bg-card px-3 py-2
                transition-all duration-300
                hover:border-primary/50
                hover:bg-accent
              "
            >
              <div
                className="
                  relative flex size-10 shrink-0
                  items-center justify-center
                  overflow-hidden rounded-full
                  border-2 border-primary/40
                  bg-primary/10
                "
              >
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={`${user.name || "User"}'s profile`}
                    fill
                    sizes="40px"
                    unoptimized
                    className="object-cover"
                  />
                ) : (
                  <span className="text-sm font-bold text-primary">
                    {user.name?.charAt(0).toUpperCase() || (
                      <UserRound size={20} />
                    )}
                  </span>
                )}
              </div>

              <div className="flex min-w-0 flex-col items-start">
                <span className="max-w-32 truncate text-sm font-semibold text-foreground">
                  {user.name || "User"}
                </span>

                <span className="text-xs capitalize text-muted-foreground">
                  {user.role || "Member"}
                </span>
              </div>

              <ArrowUpRight
                size={16}
                className="
                  text-muted-foreground
                  transition-all duration-300
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5
                  group-hover:text-primary
                "
              />
            </Link>
          )}

          <div className="border-l border-border pl-5">
            <ThemeToggle />
          </div>
        </div>
      </section>

      <MobileNav />
    </nav>
  );
};

export default Navbar;
