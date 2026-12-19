"use client";

import { useTranslations } from "next-intl";
import {
  LayoutDashboard,
  Bookmark,
  Bell,
  PhoneCall,
  User,
  Store,
  PlusCircle,
  ShieldCheck,
  MessageSquare,
  ListChecks,
} from "lucide-react";
import { Link, usePathname } from "@/lib/i18n";
import { useMockAuth } from "@/lib/mock/auth";
import { cn } from "@/lib/utils";

export function DashboardSidebar() {
  const t = useTranslations("nav");
  const { role } = useMockAuth();
  const pathname = usePathname();

  const isSellerSection = pathname.startsWith("/sell");
  const canSell = role === "seller" || role === "both";

  const buyerLinks = [
    { href: "/dashboard", label: t("dashboard"), icon: LayoutDashboard },
    { href: "/saved", label: t("saved"), icon: Bookmark },
    { href: "/alerts", label: t("alerts"), icon: Bell },
    { href: "/my-inquiries", label: t("inquiries"), icon: PhoneCall },
    { href: "/profile", label: t("profile"), icon: User },
  ];

  const sellerLinks = [
    { href: "/sell", label: t("sellerDashboard"), icon: Store },
    { href: "/sell/goats", label: "My Goats", icon: ListChecks },
    { href: "/sell/goats/new", label: "Add Goat", icon: PlusCircle },
    { href: "/sell/farm", label: "Farm Profile", icon: Store },
    { href: "/sell/verification", label: "Verification", icon: ShieldCheck },
    { href: "/sell/reviews", label: "Reviews", icon: MessageSquare },
    { href: "/sell/profile", label: t("profile"), icon: User },
  ];

  const links = isSellerSection && canSell ? sellerLinks : buyerLinks;

  return (
    <aside className="hidden w-64 shrink-0 border-r border-stone-200 bg-white p-4 md:flex md:flex-col md:gap-6">
      {canSell && (
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-stone-100 p-1">
          <Link
            href="/dashboard"
            className={cn(
              "flex min-h-10 items-center justify-center rounded-lg text-sm font-medium transition-colors",
              !isSellerSection
                ? "bg-white text-primary shadow-sm"
                : "text-stone-600 hover:text-stone-900"
            )}
          >
            Buyer
          </Link>
          <Link
            href="/sell"
            className={cn(
              "flex min-h-10 items-center justify-center rounded-lg text-sm font-medium transition-colors",
              isSellerSection
                ? "bg-white text-primary shadow-sm"
                : "text-stone-600 hover:text-stone-900"
            )}
          >
            Seller
          </Link>
        </div>
      )}

      <nav className="flex flex-col gap-1" aria-label="Dashboard navigation">
        {links.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/sell" || item.href === "/dashboard"
              ? pathname === item.href
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-h-11 items-center gap-3 rounded-xl px-3 text-base font-medium transition-colors",
                active
                  ? "bg-green-50 text-primary"
                  : "text-stone-700 hover:bg-stone-100"
              )}
            >
              <Icon className="size-5 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
