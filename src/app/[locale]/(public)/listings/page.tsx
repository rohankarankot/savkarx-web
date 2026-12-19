"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { usePathname, useRouter } from "@/lib/i18n";
import { getListings } from "@/lib/mock/api";
import type { GoatGender, ListingSortOption } from "@/lib/mock/types";
import { ListingFilters } from "@/components/listing/listing-filters";
import { ListingGrid } from "@/components/listing/listing-grid";
import { ListingGridSkeleton } from "@/components/shared/loading-skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

  const q = searchParams.get("q") ?? "";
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
  const pageParam = Math.max(1, Number(searchParams.get("page") ?? 1) || 1);
  const PAGE_SIZE = 12;

  const { data: listings = [], isLoading } = useQuery({
    queryKey: [
      "listings",
      q,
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
        q,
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

  const totalPages = Math.max(1, Math.ceil(listings.length / PAGE_SIZE));
  const currentPage = Math.min(pageParam, totalPages);
  const paginatedListings = listings.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function handlePageChange(nextPage: number) {
    const next = new URLSearchParams(searchParams.toString());
    if (nextPage <= 1) {
      next.delete("page");
    } else {
      next.set("page", String(nextPage));
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: true });
  }

  function handleSearchChange(value: string) {
    const next = new URLSearchParams(searchParams.toString());
    next.delete("page");
    if (!value.trim()) {
      next.delete("q");
    } else {
      next.set("q", value);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function handleSortChange(nextSort: string | null) {
    const next = new URLSearchParams(searchParams.toString());
    next.delete("page");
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
          <div className="flex flex-col gap-3 rounded-xl border border-stone-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-1 items-center gap-2.5">
              <div className="lg:hidden">
                <ListingFilters />
              </div>
              <div className="relative flex-1 sm:max-w-xs">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400" />
                <Input
                  type="search"
                  value={q}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search goats..."
                  aria-label="Search goats"
                  className="min-h-11 rounded-xl bg-stone-50 pl-9 text-sm"
                />
              </div>
              <p className="hidden text-sm font-semibold text-stone-700 sm:block">
                {isLoading ? "Searching..." : `${listings.length} goats`}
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
            listings={paginatedListings}
            isLoading={isLoading}
            onClearFilters={() => router.replace(pathname)}
          />

          {/* Pagination */}
          {!isLoading && totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-3"
            >
              <p className="text-sm text-stone-600">
                Page <span className="font-semibold text-stone-900">{currentPage}</span> of{" "}
                <span className="font-semibold text-stone-900">{totalPages}</span>
              </p>

              <div className="flex items-center gap-1.5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={currentPage <= 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                  className="min-h-10 gap-1 rounded-xl px-3"
                >
                  <ChevronLeft className="size-4" />
                  <span className="hidden sm:inline">Prev</span>
                </Button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <Button
                    key={pageNum}
                    type="button"
                    variant={pageNum === currentPage ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePageChange(pageNum)}
                    aria-current={pageNum === currentPage ? "page" : undefined}
                    className="size-10 rounded-xl p-0 text-sm font-semibold"
                  >
                    {pageNum}
                  </Button>
                ))}

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={currentPage >= totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                  className="min-h-10 gap-1 rounded-xl px-3"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="size-4" />
                </Button>
              </div>
            </nav>
          )}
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
