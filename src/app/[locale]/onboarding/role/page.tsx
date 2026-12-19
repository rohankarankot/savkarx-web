"use client";

import { useEffect, useState } from "react";
import { ShoppingBag, Store, Repeat } from "lucide-react";
import { useRouter } from "@/lib/i18n";
import { useMockAuth } from "@/lib/mock/auth";
import type { UserRole } from "@/lib/mock/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ROLE_OPTIONS: Array<{
  value: UserRole;
  title: string;
  desc: string;
  icon: typeof ShoppingBag;
}> = [
  {
    value: "buyer",
    title: "I want to buy",
    desc: "Browse verified goats, compare ₹/kg rates, and contact farmers.",
    icon: ShoppingBag,
  },
  {
    value: "seller",
    title: "I want to sell",
    desc: "List goats with digital Goat Passports and reach direct buyers.",
    icon: Store,
  },
  {
    value: "both",
    title: "Both",
    desc: "Buy breeding stock and sell goats from my farm.",
    icon: Repeat,
  },
];

export default function OnboardingRolePage() {
  const { user, isAuthenticated, setRole } = useMockAuth();
  const router = useRouter();
  const [selected, setSelected] = useState<UserRole>(user?.role ?? "seller");

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/auth/signin");
    }
  }, [isAuthenticated, router]);

  function handleContinue() {
    setRole(selected);
    router.push("/onboarding/profile");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-4 py-10">
      <div className="w-full max-w-xl space-y-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="space-y-1.5 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Step 1 of 2
          </p>
          <h1 className="text-2xl font-extrabold text-stone-900">
            How do you want to use Savkar?
          </h1>
          <p className="text-base text-stone-600">
            You can change this anytime in your profile.
          </p>
        </div>

        <div className="space-y-3" role="radiogroup" aria-label="Account role">
          {ROLE_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = selected === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelected(opt.value)}
                className={cn(
                  "flex w-full items-start gap-4 rounded-xl border-2 p-4 text-left transition-all",
                  active
                    ? "border-primary bg-green-50/70"
                    : "border-stone-200 bg-white hover:border-stone-300"
                )}
              >
                <div
                  className={cn(
                    "mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-xl",
                    active
                      ? "bg-primary text-white"
                      : "bg-stone-100 text-stone-600"
                  )}
                >
                  <Icon className="size-5" />
                </div>
                <div className="flex-1">
                  <p className="text-base font-bold text-stone-900">
                    {opt.title}
                  </p>
                  <p className="mt-0.5 text-sm text-stone-600">{opt.desc}</p>
                </div>
                <div
                  className={cn(
                    "mt-1 size-5 shrink-0 rounded-full border-2",
                    active
                      ? "border-primary bg-primary ring-2 ring-green-200"
                      : "border-stone-300"
                  )}
                />
              </button>
            );
          })}
        </div>

        <Button
          type="button"
          onClick={handleContinue}
          className="min-h-12 w-full rounded-xl text-base font-bold normal-case tracking-normal"
        >
          Continue
        </Button>
      </div>
    </main>
  );
}
