"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "@/lib/i18n";
import { useMockAuth } from "@/lib/mock/auth";
import { Navbar } from "@/components/layout/navbar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { isAuthenticated, role } = useMockAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/auth/signin");
      return;
    }
    if (
      pathname.startsWith("/sell") &&
      role !== "seller" &&
      role !== "both"
    ) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, role, pathname, router]);

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <div className="mx-auto w-full max-w-5xl flex-1 space-y-4 p-4 sm:p-6">
          <Skeleton className="h-10 w-48 rounded-xl" />
          <Skeleton className="h-48 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="mx-auto flex w-full max-w-7xl flex-1">
        <DashboardSidebar />
        <main className="min-w-0 flex-1 px-4 py-6 pb-24 sm:px-6 md:pb-10">
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
