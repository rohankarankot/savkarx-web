"use client";

import { useLocale } from "next-intl";
import { Globe } from "lucide-react";
import { usePathname, useRouter, locales, type Locale, LOCALE_LABELS } from "@/lib/i18n";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function LanguageSwitcher({
  compact = false,
  iconOnly = false,
}: {
  compact?: boolean;
  iconOnly?: boolean;
}) {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  function handleSelect(nextLocale: Locale) {
    router.replace(pathname, { locale: nextLocale });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size={iconOnly ? "icon" : "sm"}
            aria-label="Switch language"
            className={
              iconOnly
                ? "size-11 rounded-xl border-stone-200"
                : "min-h-11 gap-1.5 rounded-xl border-stone-200 px-3 text-sm font-medium"
            }
          >
            <Globe className="size-4 text-primary" />
            {!iconOnly && (
              <span>{compact ? locale.toUpperCase() : LOCALE_LABELS[locale]}</span>
            )}
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="min-w-36 rounded-xl">
        {locales.map((loc) => (
          <DropdownMenuItem
            key={loc}
            onClick={() => handleSelect(loc)}
            className="min-h-11 cursor-pointer rounded-lg text-base"
          >
            <span className="flex w-full items-center justify-between">
              <span>{LOCALE_LABELS[loc]}</span>
              {loc === locale && (
                <span className="text-xs font-semibold text-primary">✓</span>
              )}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
