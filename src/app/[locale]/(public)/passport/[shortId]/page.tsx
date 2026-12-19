import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getFarmById, getListingByShortId } from "@/lib/mock/api";
import { PassportCard } from "@/components/goat/passport-card";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; shortId: string }>;
}): Promise<Metadata> {
  const { shortId } = await params;
  const listing = await getListingByShortId(shortId);

  if (!listing) {
    return { title: "Goat Passport Not Found" };
  }

  const title = `Goat Passport ${listing.shortId} · ${listing.goat.breed} (${listing.goat.weightKg}kg)`;
  const ogImage = `/api/og/passport?breed=${encodeURIComponent(listing.goat.breed)}&weight=${listing.goat.weightKg}&price=${encodeURIComponent(listing.totalPrice.toLocaleString("en-IN"))}`;

  return {
    title,
    description: `Verified Goat Passport for ${listing.goat.name} (${listing.goat.breed}, ${listing.goat.weightKg} kg) in ${listing.district}.`,
    openGraph: {
      title,
      description: `₹${listing.totalPrice.toLocaleString("en-IN")} · ${listing.goat.healthRecords.length} health records`,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  };
}

export default async function PassportPage({
  params,
}: {
  params: Promise<{ locale: string; shortId: string }>;
}) {
  const { locale, shortId } = await params;
  setRequestLocale(locale);

  const listing = await getListingByShortId(shortId);
  if (!listing) {
    notFound();
  }

  const farm = await getFarmById(listing.farmId);
  const shareUrl = `https://savkargoatfarm.in/${locale}/passport/${listing.shortId}`;

  return (
    <main className="px-4 py-6 sm:px-6 sm:py-10">
      <PassportCard listing={listing} farm={farm} shareUrl={shareUrl} />
    </main>
  );
}
