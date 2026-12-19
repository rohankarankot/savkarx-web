"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  Menu,
  Plus,
  User as UserIcon,
  LogOut,
  LayoutDashboard,
  Store,
  Search,
  HelpCircle,
  BookOpen,
  Bookmark,
  Bell,
  ChevronRight,
} from "lucide-react";
import { Link, usePathname, useRouter } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useMockAuth } from "@/lib/mock/auth";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LanguageSwitcher } from "@/components/shared/language-switcher";

export function Navbar() {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const { user, isAuthenticated, signOut } = useMockAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  const isSeller = user?.role === "seller" || user?.role === "both";

  return (
    <header className="no-print sticky top-0 z-40 w-full border-b border-stone-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-primary"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-base font-extrabold text-primary-foreground">
            S
          </span>
          <span className="truncate">{tCommon("brandShort")}</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/listings"
            className="text-base font-medium text-stone-700 transition-colors hover:text-primary"
          >
            {t("browse")}
          </Link>
          <Link
            href="/sell"
            className="text-base font-medium text-stone-700 transition-colors hover:text-primary"
          >
            {t("sell")}
          </Link>
          <Link
            href="/how-it-works"
            className="text-base font-medium text-stone-700 transition-colors hover:text-primary"
          >
            {t("howItWorks")}
          </Link>
          <Link
            href="/breeds"
            className="text-base font-medium text-stone-700 transition-colors hover:text-primary"
          >
            {t("breeds")}
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher iconOnly />
          {isAuthenticated && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    className="min-h-11 gap-2 rounded-xl px-2 normal-case tracking-normal"
                  >
                    <Avatar className="size-8 border border-stone-200">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                    <span className="max-w-28 truncate text-sm font-medium">
                      {user.name}
                    </span>
                  </Button>
                }
              />
              <DropdownMenuContent align="end" className="w-52 rounded-xl">
                <DropdownMenuItem
                  onClick={() => router.push("/dashboard")}
                  className="min-h-11 cursor-pointer gap-2 rounded-lg text-base"
                >
                  <LayoutDashboard className="size-4" />
                  {t("dashboard")}
                </DropdownMenuItem>
                {isSeller && (
                  <DropdownMenuItem
                    onClick={() => router.push("/sell")}
                    className="min-h-11 cursor-pointer gap-2 rounded-lg text-base"
                  >
                    <Store className="size-4" />
                    {t("sellerDashboard")}
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem
                  onClick={() => router.push("/profile")}
                  className="min-h-11 cursor-pointer gap-2 rounded-lg text-base"
                >
                  <UserIcon className="size-4" />
                  {t("profile")}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => {
                    signOut();
                    router.push("/");
                  }}
                  className="min-h-11 cursor-pointer gap-2 rounded-lg text-base text-destructive"
                >
                  <LogOut className="size-4" />
                  {t("signOut")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link
              href="/auth/signin"
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-amber-500 px-5 text-sm font-semibold text-stone-900 transition-colors hover:bg-amber-400"
            >
              {t("signIn")}
            </Link>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher iconOnly />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Open menu"
                  className="min-h-11 min-w-11 rounded-xl border-stone-200"
                >
                  <Menu className="size-5" />
                </Button>
              }
            />
            <SheetContent
              side="right"
              className="flex w-[85vw] max-w-sm flex-col justify-between bg-stone-50 p-0"
            >
              <div>
                {/* Drawer Header */}
                <SheetHeader className="border-b border-stone-200 bg-white px-5 py-4 text-left">
                  <SheetTitle className="flex items-center gap-2.5 text-lg font-extrabold text-primary">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-sm font-extrabold text-white">
                      S
                    </span>
                    <div className="min-w-0">
                      <p className="truncate leading-tight">{tCommon("brandName")}</p>
                      <p className="text-xs font-normal text-stone-500">
                        {tCommon("tagline")}
                      </p>
                    </div>
                  </SheetTitle>
                </SheetHeader>

                <div className="space-y-5 p-4">
                  {/* User Summary Card (when signed in) */}
                  {isAuthenticated && user && (
                    <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-3.5 shadow-xs">
                      <Avatar className="size-11 border border-stone-200">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{initials}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-stone-900">
                          {user.name}
                        </p>
                        <p className="truncate text-xs text-stone-500">
                          {user.district} ·{" "}
                          <span className="capitalize">{user.role}</span>
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Marketplace Links */}
                  <div className="space-y-1">
                    <p className="px-2 text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Marketplace
                    </p>
                    <div className="space-y-1 rounded-2xl border border-stone-200 bg-white p-1.5">
                      {[
                        { href: "/listings", label: t("browse"), icon: Search },
                        { href: "/sell", label: t("sell"), icon: Store },
                        { href: "/how-it-works", label: t("howItWorks"), icon: HelpCircle },
                        { href: "/breeds", label: t("breeds"), icon: BookOpen },
                      ].map((item) => {
                        const Icon = item.icon;
                        const active = pathname.startsWith(item.href);
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className={cn(
                              "flex min-h-11 items-center justify-between rounded-xl px-3 text-sm font-semibold transition-colors",
                              active
                                ? "bg-green-50 text-primary"
                                : "text-stone-700 hover:bg-stone-50"
                            )}
                          >
                            <span className="flex items-center gap-3">
                              <Icon className="size-4 shrink-0" />
                              {item.label}
                            </span>
                            <ChevronRight className="size-4 text-stone-300" />
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Account Links (when signed in) */}
                  {isAuthenticated && user && (
                    <div className="space-y-1">
                      <p className="px-2 text-xs font-semibold uppercase tracking-wider text-stone-400">
                        Account
                      </p>
                      <div className="space-y-1 rounded-2xl border border-stone-200 bg-white p-1.5">
                        {[
                          { href: "/dashboard", label: t("dashboard"), icon: LayoutDashboard },
                          { href: "/saved", label: t("saved"), icon: Bookmark },
                          { href: "/alerts", label: t("alerts"), icon: Bell },
                          { href: "/profile", label: t("profile"), icon: UserIcon },
                        ].map((item) => {
                          const Icon = item.icon;
                          const active = pathname === item.href;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setOpen(false)}
                              className={cn(
                                "flex min-h-11 items-center justify-between rounded-xl px-3 text-sm font-semibold transition-colors",
                                active
                                  ? "bg-green-50 text-primary"
                                  : "text-stone-700 hover:bg-stone-50"
                              )}
                            >
                              <span className="flex items-center gap-3">
                                <Icon className="size-4 shrink-0" />
                                {item.label}
                              </span>
                              <ChevronRight className="size-4 text-stone-300" />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="space-y-2.5 border-t border-stone-200 bg-white p-4">
                {isAuthenticated && user ? (
                  <>
                    {isSeller && (
                      <Link
                        href="/sell/goats/new"
                        onClick={() => setOpen(false)}
                        className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 text-sm font-bold text-stone-950 hover:bg-amber-400"
                      >
                        <Plus className="size-4" />
                        Add New Goat
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        signOut();
                        setOpen(false);
                        router.push("/");
                      }}
                      className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50/60 px-4 text-sm font-semibold text-destructive hover:bg-red-50"
                    >
                      <LogOut className="size-4" />
                      {t("signOut")}
                    </button>
                  </>
                ) : (
                  <Link
                    href="/auth/signin"
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 w-full items-center justify-center rounded-xl bg-amber-500 px-4 text-base font-bold text-stone-950 hover:bg-amber-400"
                  >
                    {t("signIn")}
                  </Link>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
