"use client";

import { useTranslations } from "next-intl";
import { Home, Search, PlusCircle, Bell, User } from "lucide-react";
import { Link, usePathname } from "@/lib/i18n";
import { useMockAuth } from "@/lib/mock/auth";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const t = useTranslations("nav");
  const { isAuthenticated, role } = useMockAuth();
  const pathname = usePathname();

  if (!isAuthenticated) {
    return null;
  }

  const sellHref = role === "seller" || role === "both" ? "/sell" : "/sell/goats/new";

  const items = [
    { href: "/", label: t("home"), icon: Home, match: (p: string) => p === "/" },
    {
      href: "/listings",
      label: t("browse"),
      icon: Search,
      match: (p: string) => p.startsWith("/listings"),
    },
    {
      href: sellHref,
      label: t("sell"),
      icon: PlusCircle,
      match: (p: string) => p.startsWith("/sell"),
    },
    {
      href: "/alerts",
      label: t("alerts"),
      icon: Bell,
      match: (p: string) => p.startsWith("/alerts"),
    },
    {
      href: "/profile",
      label: t("profile"),
      icon: User,
      match: (p: string) => p.startsWith("/profile") || p.startsWith("/dashboard"),
    },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 backdrop-blur md:hidden"
    >
      <div className="grid grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = item.match(pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 text-xs font-medium transition-colors",
                active ? "text-primary" : "text-stone-500 hover:text-stone-800"
              )}
            >
              <Icon className={cn("size-5", active && "stroke-[2.5]")} />
              <span className="truncate max-w-full">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
