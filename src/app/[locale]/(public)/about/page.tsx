import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

export const metadata: Metadata = {
  title: "About Savkar Goat Farm",
};

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="mx-auto max-w-3xl space-y-5 px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold text-stone-900">
        About Savkar Goat Farm
      </h1>
      <p className="text-base leading-relaxed text-stone-700">
        Savkar Goat Farm is a location-based marketplace built to connect Indian
        goat farmers directly with buyers. Our mission is to eliminate unfair
        middlemen, bring transparent live-weight per-kg pricing to rural
        livestock trade, and give every goat a verifiable digital health
        passport.
      </p>
      <p className="text-base leading-relaxed text-stone-700">
        Starting across Maharashtra — from Pune and Ahmednagar to Beed, Solapur,
        and Nashik — we help farmers showcase their breeds, vaccination history,
        and farm verification tier in a single shareable link.
      </p>
    </main>
  );
}
