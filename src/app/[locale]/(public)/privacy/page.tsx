import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="mx-auto max-w-3xl space-y-5 px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold text-stone-900">Privacy Policy</h1>
      <p className="text-base text-stone-700">
        Savkar Goat Farm respects the privacy of farmers and buyers. In Phase 1,
        all demo data and preferences are stored locally in your browser via
        localStorage.
      </p>
      <p className="text-base text-stone-700">
        When you contact a seller via phone or WhatsApp, your inquiry is logged
        locally to help you track conversations and leave verified reviews.
      </p>
    </main>
  );
}
