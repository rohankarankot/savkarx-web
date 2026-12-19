"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, Plus, User as UserIcon, LogOut, LayoutDashboard, Store } from "lucide-react";
import { Link, useRouter } from "@/lib/i18n";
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
          <LanguageSwitcher />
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
          <LanguageSwitcher compact />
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
            <SheetContent side="right" className="w-80 bg-white p-6">
              <SheetHeader className="text-left">
                <SheetTitle className="text-xl font-bold text-primary">
                  {tCommon("brandName")}
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-2">
                <Link
                  href="/listings"
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center rounded-xl px-3 text-base font-medium text-stone-800 hover:bg-stone-100"
                >
                  {t("browse")}
                </Link>
                <Link
                  href="/sell"
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center rounded-xl px-3 text-base font-medium text-stone-800 hover:bg-stone-100"
                >
                  {t("sell")}
                </Link>
                <Link
                  href="/how-it-works"
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center rounded-xl px-3 text-base font-medium text-stone-800 hover:bg-stone-100"
                >
                  {t("howItWorks")}
                </Link>
                <Link
                  href="/breeds"
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center rounded-xl px-3 text-base font-medium text-stone-800 hover:bg-stone-100"
                >
                  {t("breeds")}
                </Link>
                <div className="my-3 border-t border-stone-200" />
                {isAuthenticated && user ? (
                  <>
                    <Link
                      href="/dashboard"
                      onClick={() => setOpen(false)}
                      className="flex min-h-11 items-center rounded-xl px-3 text-base font-medium text-stone-800 hover:bg-stone-100"
                    >
                      {t("dashboard")}
                    </Link>
                    {isSeller && (
                      <Link
                        href="/sell/goats/new"
                        onClick={() => setOpen(false)}
                        className="flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 text-base font-semibold text-white"
                      >
                        <Plus className="size-4" />
                        {t("sell")}
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        signOut();
                        setOpen(false);
                        router.push("/");
                      }}
                      className="flex min-h-11 items-center rounded-xl px-3 text-left text-base font-medium text-destructive hover:bg-red-50"
                    >
                      {t("signOut")}
                    </button>
                  </>
                ) : (
                  <Link
                    href="/auth/signin"
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center justify-center rounded-xl bg-amber-500 px-4 text-base font-semibold text-stone-900"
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
