"use client";
import Link from "next/link";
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
    <>
      <nav
        className={`w-full h-[100px] duration-300 ${scrolled ? "fixed z-15 top-0 bg-[#111827]/90 shadow-lg backdrop-blur-md" : "relative bg-transparent"}`}
      >
        <section className="hidden lg:flex size-full flex justify-around items-center px-10 bg-[#111827] text-white">
          <section>
            <h2>DEVLOG</h2>
          </section>
          <section className="w-[50vw] sm:w-[30vw] flex justify-center items-center">
            <NavLinks />
          </section>
          <section className="w-[10vw] flex justify-between items-center">
            <section className="flex items-center gap-5">
              {!user && status !== "loading" && (
                <Link
                  href={signInUp.Signin.href}
                  className="
                    flex h-10 items-center justify-center
                    rounded-lg bg-[#2563EB] px-5
                    text-sm font-semibold
                    transition-colors hover:bg-[#1D4ED8]
                  "
                >
                  {signInUp.Signin.name}
                </Link>
              )}

              {user && (
                <Link
                  href={dashboardHref}
                  className="
                  group flex items-center gap-3
                  rounded-xl border border-white/10
                  bg-white/5 px-3 py-2
                  transition-all duration-300
                  hover:border-primary/50
                  hover:bg-white/10
                  "
                >
                  <div
                    className="
                    flex h-10 w-10 shrink-0
                    items-center justify-center
                    overflow-hidden rounded-full
                    border-2 border-primary/50
                    bg-primary/20
                  "
                  >
                    {user.image ? (
                      <img
                      src={`http://localhost:3002/media/${user.avatar?.id}/access`}
                        alt={`${user.name}'s profile`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-sm font-bold text-white">
                        {user.name?.charAt(0).toUpperCase() || (
                          <UserRound size={20} />
                        )}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col items-start">
                    <span className="max-w-32 truncate text-sm font-semibold">
                      {user.name || "User"}
                    </span>

                    <span className="text-xs capitalize text-gray-400">
                      {user.role || "Member"}
                    </span>
                  </div>

                  <ArrowUpRight
                    size={16}
                    className="
              text-gray-400
              transition-all duration-300
              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
              group-hover:text-primary
            "
                  />
                </Link>
              )}

              <ThemeToggle />
            </section>
          </section>
        </section>
        <MobileNav />
      </nav>
    </>
  );
};

export default Navbar;
