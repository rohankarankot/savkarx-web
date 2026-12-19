import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="mx-auto max-w-3xl space-y-5 px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold text-stone-900">
        Terms of Service
      </h1>
      <p className="text-base text-stone-700">
        Savkar Goat Farm acts as a discovery platform connecting goat farmers
        and buyers. Buyers are encouraged to verify live weight, health records,
        and physical condition in person before completing payment.
      </p>
      <p className="text-base text-stone-700">
        Listings must represent real, healthy livestock with accurate breed,
        weight, and vaccination details.
      </p>
    </main>
  );
}
