"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { usePathname, useRouter } from "@/lib/i18n";
import { getListings } from "@/lib/mock/api";
import type { GoatGender, ListingSortOption } from "@/lib/mock/types";
import { ListingFilters } from "@/components/listing/listing-filters";
import { ListingGrid } from "@/components/listing/listing-grid";
import { ListingGridSkeleton } from "@/components/shared/loading-skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function BrowseContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const breeds = (searchParams.get("breed") ?? "").split(",").filter(Boolean);
  const gender = (searchParams.get("gender") ?? "any") as "any" | GoatGender;
  const minWeight = searchParams.get("minWeight")
    ? Number(searchParams.get("minWeight"))
    : undefined;
  const maxWeight = searchParams.get("maxWeight")
    ? Number(searchParams.get("maxWeight"))
    : undefined;
  const minPrice = searchParams.get("minPrice")
    ? Number(searchParams.get("minPrice"))
    : undefined;
  const maxPrice = searchParams.get("maxPrice")
    ? Number(searchParams.get("maxPrice"))
    : undefined;
  const district = searchParams.get("district") ?? undefined;
  const verifiedOnly = searchParams.get("verified") === "true";
  const hasVideo = searchParams.get("video") === "true";
  const sort = (searchParams.get("sort") ?? "newest") as ListingSortOption;

  const { data: listings = [], isLoading } = useQuery({
    queryKey: [
      "listings",
      breeds.join(","),
      gender,
      minWeight,
      maxWeight,
      minPrice,
      maxPrice,
      district,
      verifiedOnly,
      hasVideo,
      sort,
    ],
    queryFn: () =>
      getListings({
        breeds,
        gender,
        minWeight,
        maxWeight,
        minPrice,
        maxPrice,
        district,
        verifiedOnly,
        hasVideo,
        sort,
      }),
  });

  function handleSortChange(nextSort: string | null) {
    const next = new URLSearchParams(searchParams.toString());
    if (!nextSort || nextSort === "newest") {
      next.delete("sort");
    } else {
      next.set("sort", nextSort);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-stone-900 sm:text-3xl">
          Browse Verified Goats
        </h1>
        <p className="mt-1 text-sm text-stone-600 sm:text-base">
          Transparent per-kg pricing directly from Maharashtra farms.
        </p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        {/* Desktop aside + Mobile sheet trigger */}
        <div className="hidden lg:block">
          <ListingFilters />
        </div>

        <div className="min-w-0 flex-1 space-y-4">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-3">
            <div className="flex items-center gap-3">
              <div className="lg:hidden">
                <ListingFilters />
              </div>
              <p className="text-sm font-semibold text-stone-700 sm:text-base">
                {isLoading ? "Searching..." : `${listings.length} goats found`}
              </p>
            </div>

            <Select value={sort} onValueChange={handleSortChange}>
              <SelectTrigger
                aria-label="Sort listings"
                className="min-h-11 w-48 rounded-xl bg-stone-50 text-sm font-medium"
              >
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest first</SelectItem>
                <SelectItem value="price_per_kg_asc">
                  Price/kg: Low to High
                </SelectItem>
                <SelectItem value="weight_desc">
                  Weight: High to Low
                </SelectItem>
                <SelectItem value="distance_asc">Nearest first</SelectItem>
                <SelectItem value="verified_first">Verified first</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <ListingGrid
            listings={listings}
            isLoading={isLoading}
            onClearFilters={() => router.replace(pathname)}
          />
        </div>
      </div>
    </main>
  );
}

export default function ListingsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <ListingGridSkeleton />
        </div>
      }
    >
      <BrowseContent />
    </Suspense>
  );
}
