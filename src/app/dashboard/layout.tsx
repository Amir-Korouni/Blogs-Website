import type { Metadata } from "next";
import "@/app/globals.css";
import AuthProtected from "@/shared/lib/auth/auth-Protected";
import QueryProvider from "@/shared/lib/providers/QueryProvider";
import DashboardHeader from "@/entities/dashboard/dashboardHeader";
import { auth } from "@/shared/lib/auth/auth";

export const metadata: Metadata = {
  title: {
    template: "%s | DEVLOG Dashboard",
    default: "Dashboard",
  },

  description: "Manage your DEVLOG content.",

  robots: {
    index: false,
    follow: false,
  },
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  AuthProtected();
  const session = await auth()
  return (
    <QueryProvider>
      <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
        <div className="w-full grow p-6 overflow-x-hidden md:overflow-y-auto">
        <DashboardHeader user={session?.user.name}/>
          {children}
        </div>
      </div>
    </QueryProvider>
  );
}
