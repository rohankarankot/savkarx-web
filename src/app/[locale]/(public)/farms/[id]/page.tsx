import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import {
  getFarmById,
  getListings,
  getReviewsByFarmId,
} from "@/lib/mock/api";
import { FarmProfileClient } from "@/components/farm/farm-profile-client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const farm = await getFarmById(id);
  if (!farm) return { title: "Farm Not Found" };

  return {
    title: `${farm.name} — ${farm.district}, ${farm.state}`,
    description: farm.description,
    openGraph: {
      title: `${farm.name} (${farm.district})`,
      description: farm.description,
      images: [{ url: farm.coverImage }],
    },
  };
}

export default async function FarmProfilePage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const farm = await getFarmById(id);
  if (!farm) {
    notFound();
  }

  const [listings, reviews] = await Promise.all([
    getListings({ farmId: farm.id }),
    getReviewsByFarmId(farm.id),
  ]);

  return (
    <FarmProfileClient farm={farm} listings={listings} reviews={reviews} />
  );
}
