"use client";

import { Loader2, LogIn, Phone } from "lucide-react";
import { toast } from "sonner";
import { Link, useRouter } from "@/lib/i18n";
import { useMockAuth } from "@/lib/mock/auth";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function SignInPage() {
  const { signInWithGoogle, isLoading } = useMockAuth();
  const router = useRouter();

  async function handleGoogleSignIn() {
    const { isNewUser } = await signInWithGoogle();
    toast.success("Signed in as Ramesh Patil");
    router.push(isNewUser ? "/onboarding/role" : "/dashboard");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-4 py-10">
      <div className="w-full max-w-md space-y-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="space-y-2 text-center">
          <Link
            href="/"
            className="mx-auto inline-flex size-12 items-center justify-center rounded-2xl bg-primary text-xl font-extrabold text-white"
          >
            S
          </Link>
          <h1 className="text-2xl font-extrabold text-stone-900">
            Welcome to Savkar
          </h1>
          <p className="text-base text-stone-600">
            Buy and sell verified goats directly with Indian farmers.
          </p>
        </div>

        <div className="space-y-4">
          <Button
            type="button"
            disabled={isLoading}
            onClick={handleGoogleSignIn}
            className="min-h-12 w-full gap-3 rounded-xl bg-amber-500 text-base font-bold text-stone-950 normal-case tracking-normal hover:bg-amber-400"
          >
            {isLoading ? (
              <Loader2 className="size-5 animate-spin" />
            ) : (
              <LogIn className="size-5" />
            )}
            <span>{isLoading ? "Signing in..." : "Continue with Google"}</span>
          </Button>

          <div className="relative flex items-center py-1">
            <div className="grow border-t border-stone-200" />
            <span className="mx-3 shrink-0 text-xs font-semibold uppercase text-stone-400">
              or
            </span>
            <div className="grow border-t border-stone-200" />
          </div>

          <Tooltip>
            <TooltipTrigger
              render={
                <span className="block w-full">
                  <Button
                    type="button"
                    variant="outline"
                    disabled
                    className="min-h-12 w-full gap-2 rounded-xl border-stone-200 text-base font-semibold normal-case tracking-normal"
                  >
                    <Phone className="size-4" />
                    Sign in with phone (coming soon)
                  </Button>
                </span>
              }
            />
            <TooltipContent>
              OTP login will be enabled in Phase 2
            </TooltipContent>
          </Tooltip>
        </div>

        <p className="rounded-xl bg-stone-50 p-3 text-center text-sm text-stone-600">
          Farmer without Gmail?{" "}
          <a
            href="https://wa.me/919822011223"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline"
          >
            WhatsApp us at +91-9822011223
          </a>
        </p>
      </div>
    </main>
  );
}
