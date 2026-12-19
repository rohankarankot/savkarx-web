import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import {
  getFarmById,
  getListingById,
  getSimilarListings,
} from "@/lib/mock/api";
import { ListingDetailClient } from "@/components/listing/listing-detail-client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const listing = await getListingById(id);

  if (!listing) {
    return { title: "Listing Not Found" };
  }

  const genderLabel = listing.goat.gender === "male" ? "Male" : "Female";
  const title = `${listing.goat.breed} ${genderLabel} · ${listing.goat.weightKg}kg · ₹${listing.totalPrice.toLocaleString("en-IN")} — Savkar`;
  const ogImage = `/api/og/passport?breed=${encodeURIComponent(listing.goat.breed)}&weight=${listing.goat.weightKg}&price=${encodeURIComponent(listing.totalPrice.toLocaleString("en-IN"))}`;

  return {
    title,
    description: listing.goat.description,
    openGraph: {
      title,
      description: `${listing.goat.ageMonths} months · ₹${listing.pricePerKg}/kg · ${listing.district}, ${listing.state}`,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  };
}

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const listing = await getListingById(id);
  if (!listing) {
    notFound();
  }

  const [farm, similar] = await Promise.all([
    getFarmById(listing.farmId),
    getSimilarListings(listing, 4),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${listing.goat.breed} ${listing.goat.gender} Goat — ${listing.goat.name}`,
    description: listing.goat.description,
    image: listing.goat.media
      .filter((m) => m.type === "image")
      .map((m) => m.url),
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: listing.totalPrice,
      availability:
        listing.status === "active"
          ? "https://schema.org/InStock"
          : "https://schema.org/SoldOut",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ListingDetailClient
        listing={listing}
        farm={farm}
        similarListings={similar}
      />
    </>
  );
}
