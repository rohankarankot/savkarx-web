import {
  BREEDS,
  SEED_ALERTS,
  SEED_CONTACT_EVENTS,
  SEED_FARMS,
  SEED_LISTINGS,
  SEED_REVIEWS,
} from "./data";
import { useMockStore } from "./store";
import type {
  BreedInfo,
  ContactEvent,
  Farm,
  Listing,
  ListingQueryParams,
  Review,
  SavedAlert,
  VerificationTier,
} from "./types";

const TIER_RANK: Record<VerificationTier, number> = {
  vet: 3,
  farm: 2,
  google: 1,
};

function simulateDelay(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }
  const ms = 300 + Math.floor(Math.random() * 250);
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getMergedListings(): Listing[] {
  if (typeof window === "undefined") {
    return SEED_LISTINGS;
  }
  const state = useMockStore.getState();
  const deleted = new Set(state.deletedListingIds);
  const seedMerged = SEED_LISTINGS.filter((l) => !deleted.has(l.id)).map(
    (l) => ({
      ...l,
      ...(state.listingOverrides[l.id] ?? {}),
    })
  );
  const custom = state.customListings.filter((l) => !deleted.has(l.id));
  return [...custom, ...seedMerged];
}

function getMergedFarms(): Farm[] {
  if (typeof window === "undefined") {
    return SEED_FARMS;
  }
  const overrides = useMockStore.getState().farmOverrides;
  return SEED_FARMS.map((farm) => ({
    ...farm,
    ...(overrides[farm.id] ?? {}),
  }));
}

function getMergedReviews(): Review[] {
  if (typeof window === "undefined") {
    return SEED_REVIEWS;
  }
  return useMockStore.getState().reviews;
}

export async function getListings(
  params: ListingQueryParams = {}
): Promise<Listing[]> {
  await simulateDelay();
  let items = getMergedListings();

  if (!params.includeAllStatuses) {
    items = items.filter((l) => l.status === "active");
  }
  if (params.featuredOnly) {
    items = items.filter((l) => l.isFeatured);
  }
  if (params.sellerId) {
    items = items.filter((l) => l.sellerId === params.sellerId);
  }
  if (params.farmId) {
    items = items.filter((l) => l.farmId === params.farmId);
  }
  if (params.q && params.q.trim()) {
    const query = params.q.trim().toLowerCase();
    items = items.filter(
      (l) =>
        l.goat.name.toLowerCase().includes(query) ||
        l.goat.breed.toLowerCase().includes(query) ||
        l.district.toLowerCase().includes(query) ||
        l.shortId.toLowerCase().includes(query) ||
        l.goat.description.toLowerCase().includes(query)
    );
  }
  if (params.breeds && params.breeds.length > 0) {
    const normalized = params.breeds.map((b) => b.toLowerCase());
    items = items.filter(
      (l) =>
        normalized.includes(l.goat.breedSlug.toLowerCase()) ||
        normalized.includes(l.goat.breed.toLowerCase())
    );
  }
  if (params.gender && params.gender !== "any") {
    items = items.filter((l) => l.goat.gender === params.gender);
  }
  if (params.minWeight !== undefined) {
    items = items.filter((l) => l.goat.weightKg >= params.minWeight!);
  }
  if (params.maxWeight !== undefined) {
    items = items.filter((l) => l.goat.weightKg <= params.maxWeight!);
  }
  if (params.minPrice !== undefined) {
    items = items.filter((l) => l.totalPrice >= params.minPrice!);
  }
  if (params.maxPrice !== undefined) {
    items = items.filter((l) => l.totalPrice <= params.maxPrice!);
  }
  if (params.district && params.district !== "all") {
    items = items.filter(
      (l) => l.district.toLowerCase() === params.district!.toLowerCase()
    );
  }
  if (params.verifiedOnly) {
    items = items.filter(
      (l) => l.verificationTier === "farm" || l.verificationTier === "vet"
    );
  }
  if (params.hasVideo) {
    items = items.filter((l) =>
      l.goat.media.some((media) => media.type === "video")
    );
  }

  const sort = params.sort ?? "newest";
  items = [...items].sort((a, b) => {
    switch (sort) {
      case "price_per_kg_asc":
        return a.pricePerKg - b.pricePerKg;
      case "weight_desc":
        return b.goat.weightKg - a.goat.weightKg;
      case "distance_asc":
        return a.distanceKm - b.distanceKm;
      case "verified_first":
        return (
          TIER_RANK[b.verificationTier] - TIER_RANK[a.verificationTier] ||
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      case "newest":
      default:
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }
  });

  return items;
}

export async function getFeaturedListings(): Promise<Listing[]> {
  return getListings({ featuredOnly: true });
}

export async function getListingById(id: string): Promise<Listing | null> {
  await simulateDelay();
  return getMergedListings().find((l) => l.id === id) ?? null;
}

export async function getListingByShortId(
  shortId: string
): Promise<Listing | null> {
  await simulateDelay();
  return (
    getMergedListings().find(
      (l) => l.shortId.toLowerCase() === shortId.toLowerCase()
    ) ?? null
  );
}

export async function getSimilarListings(
  listing: Listing,
  limit = 4
): Promise<Listing[]> {
  await simulateDelay();
  const active = getMergedListings().filter(
    (l) => l.status === "active" && l.id !== listing.id
  );
  const scored = active
    .map((candidate) => {
      let score = 0;
      if (candidate.goat.breedSlug === listing.goat.breedSlug) score += 2;
      if (candidate.district === listing.district) score += 1;
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((s) => s.candidate);
}

export async function getFarms(): Promise<Farm[]> {
  await simulateDelay();
  return getMergedFarms();
}

export async function getFarmById(id: string): Promise<Farm | null> {
  await simulateDelay();
  return getMergedFarms().find((f) => f.id === id) ?? null;
}

export async function getReviewsByFarmId(farmId: string): Promise<Review[]> {
  await simulateDelay();
  return getMergedReviews()
    .filter((r) => r.farmId === farmId)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}

export async function getBreeds(): Promise<BreedInfo[]> {
  await simulateDelay();
  return BREEDS;
}

export async function getSavedListings(): Promise<Listing[]> {
  await simulateDelay();
  if (typeof window === "undefined") {
    return [];
  }
  const savedIds = new Set(useMockStore.getState().savedListingIds);
  return getMergedListings().filter((l) => savedIds.has(l.id));
}

export async function getAlerts(): Promise<SavedAlert[]> {
  await simulateDelay();
  if (typeof window === "undefined") {
    return SEED_ALERTS;
  }
  return useMockStore.getState().alerts;
}

export async function getContactEvents(): Promise<ContactEvent[]> {
  await simulateDelay();
  if (typeof window === "undefined") {
    return SEED_CONTACT_EVENTS;
  }
  return useMockStore.getState().contactEvents;
}

export async function createListing(
  input: Omit<
    Listing,
    | "id"
    | "shortId"
    | "views"
    | "contactsCount"
    | "createdAt"
    | "updatedAt"
    | "expiresAt"
  >
): Promise<Listing> {
  await simulateDelay();
  const now = new Date();
  const expires = new Date(now.getTime() + 30 * 86_400_000);
  const shortNum = Math.floor(2000 + Math.random() * 7999);
  const shortId = `SAV-${shortNum}`;
  const listing: Listing = {
    ...input,
    id: `listing-${Date.now()}`,
    shortId,
    goat: {
      ...input.goat,
      shortId,
    },
    views: 1,
    contactsCount: 0,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    expiresAt: expires.toISOString(),
  };
  useMockStore.getState().addListing(listing);
  return listing;
}

export async function updateListingById(
  id: string,
  patch: Partial<Listing>
): Promise<Listing | null> {
  await simulateDelay();
  useMockStore.getState().updateListing(id, {
    ...patch,
    updatedAt: new Date().toISOString(),
  });
  return getMergedListings().find((l) => l.id === id) ?? null;
}

export async function deleteListingById(id: string): Promise<void> {
  await simulateDelay();
  useMockStore.getState().deleteListing(id);
}

export async function renewListingById(id: string): Promise<Listing | null> {
  await simulateDelay();
  const now = new Date();
  const expires = new Date(now.getTime() + 30 * 86_400_000);
  useMockStore.getState().updateListing(id, {
    status: "active",
    updatedAt: now.toISOString(),
    expiresAt: expires.toISOString(),
  });
  return getMergedListings().find((l) => l.id === id) ?? null;
}

export async function createAlert(
  input: Omit<SavedAlert, "id" | "createdAt">
): Promise<SavedAlert> {
  await simulateDelay();
  return useMockStore.getState().addAlert(input);
}

export async function updateAlertById(
  id: string,
  patch: Partial<SavedAlert>
): Promise<void> {
  await simulateDelay();
  useMockStore.getState().updateAlert(id, patch);
}

export async function deleteAlertById(id: string): Promise<void> {
  await simulateDelay();
  useMockStore.getState().deleteAlert(id);
}

export async function submitReview(
  input: Omit<Review, "id" | "createdAt">
): Promise<Review> {
  await simulateDelay();
  return useMockStore.getState().addReview(input);
}

export async function replyToFarmReview(
  reviewId: string,
  reply: string
): Promise<void> {
  await simulateDelay();
  useMockStore.getState().replyToReview(reviewId, reply);
}

export async function updateFarmProfile(
  farmId: string,
  patch: Partial<Farm>
): Promise<Farm | null> {
  await simulateDelay();
  useMockStore.getState().updateFarm(farmId, patch);
  return getMergedFarms().find((f) => f.id === farmId) ?? null;
}

export async function submitContactForm(payload: {
  name: string;
  phone: string;
  message: string;
}): Promise<{ ok: true }> {
  await simulateDelay();
  void payload;
  return { ok: true };
}

export async function submitReport(payload: {
  listingId: string;
  reason: string;
  details?: string;
}): Promise<{ ok: true }> {
  await simulateDelay();
  void payload;
  return { ok: true };
}
