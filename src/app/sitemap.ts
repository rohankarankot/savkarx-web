import type { MetadataRoute } from "next";
import { BREEDS, SEED_FARMS, SEED_LISTINGS } from "@/lib/mock/data";

const BASE_URL = "https://savkargoatfarm.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/listings",
    "/breeds",
    "/about",
    "/how-it-works",
    "/privacy",
    "/terms",
    "/contact",
  ];

  const entries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${BASE_URL}/en${path}`,
    lastModified: new Date("2026-12-19"),
    changeFrequency: path === "" || path === "/listings" ? "daily" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  for (const breed of BREEDS) {
    entries.push({
      url: `${BASE_URL}/en/listings?breed=${breed.slug}`,
      lastModified: new Date("2026-12-19"),
      changeFrequency: "daily",
      priority: 0.7,
    });
  }

  for (const listing of SEED_LISTINGS) {
    if (listing.status !== "active") continue;
    entries.push({
      url: `${BASE_URL}/en/listings/${listing.id}`,
      lastModified: new Date(listing.updatedAt),
      changeFrequency: "weekly",
      priority: 0.8,
    });
    entries.push({
      url: `${BASE_URL}/en/passport/${listing.shortId}`,
      lastModified: new Date(listing.updatedAt),
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  for (const farm of SEED_FARMS) {
    entries.push({
      url: `${BASE_URL}/en/farms/${farm.id}`,
      lastModified: new Date("2026-12-19"),
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  return entries;
}
