import { AlertTriangle } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/lib/i18n";

export default async function AuthErrorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-4 py-10">
      <div className="w-full max-w-md space-y-4 rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-red-50 text-destructive">
          <AlertTriangle className="size-6" />
        </div>
        <h1 className="text-xl font-bold text-stone-900">
          Sign in could not be completed
        </h1>
        <p className="text-base text-stone-600">
          Something went wrong while signing in. Please try again.
        </p>
        <Link
          href="/auth/signin"
          className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-primary px-5 text-base font-semibold text-white"
        >
          Back to Sign in
        </Link>
      </div>
    </main>
  );
}
