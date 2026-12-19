"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n";
import { useMockAuth } from "@/lib/mock/auth";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { cn } from "@/lib/utils";

export function Footer() {
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const { isAuthenticated } = useMockAuth();

  return (
    <footer
      className={cn(
        "no-print border-t border-stone-200 bg-white py-10",
        isAuthenticated ? "pb-24 md:pb-10" : "pb-10"
      )}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="space-y-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-lg font-bold text-primary"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-extrabold text-white">
              S
            </span>
            {tCommon("brandName")}
          </Link>
          <p className="text-sm text-stone-600">{tCommon("tagline")}</p>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-500">
            Marketplace
          </h3>
          <ul className="space-y-2 text-base">
            <li>
              <Link href="/listings" className="text-stone-700 hover:text-primary">
                {tNav("browse")}
              </Link>
            </li>
            <li>
              <Link href="/breeds" className="text-stone-700 hover:text-primary">
                {tNav("breeds")}
              </Link>
            </li>
            <li>
              <Link href="/sell" className="text-stone-700 hover:text-primary">
                {tNav("sell")}
              </Link>
            </li>
            <li>
              <Link href="/how-it-works" className="text-stone-700 hover:text-primary">
                {tNav("howItWorks")}
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-500">
            Company
          </h3>
          <ul className="space-y-2 text-base">
            <li>
              <Link href="/about" className="text-stone-700 hover:text-primary">
                {tNav("about")}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-stone-700 hover:text-primary">
                {tNav("contact")}
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="text-stone-700 hover:text-primary">
                {tNav("privacy")}
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-stone-700 hover:text-primary">
                {tNav("terms")}
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-500">
            Language
          </h3>
          <LanguageSwitcher />
          <p className="text-xs text-stone-500">
            © 2026 {tCommon("brandName")}. {tCommon("tagline")}.
          </p>
        </div>
      </div>
    </footer>
  );
}
