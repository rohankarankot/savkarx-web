"use client";

import { useQuery } from "@tanstack/react-query";
import { Bookmark } from "lucide-react";
import { getSavedListings } from "@/lib/mock/api";
import { useMockStore } from "@/lib/mock/store";
import { ListingGrid } from "@/components/listing/listing-grid";
import { EmptyState } from "@/components/shared/empty-state";

export default function SavedPage() {
  const savedIds = useMockStore((s) => s.savedListingIds);

  const { data: listings = [], isLoading } = useQuery({
    queryKey: ["saved-listings", savedIds.join(",")],
    queryFn: getSavedListings,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900 sm:text-3xl">
          Saved Goats
        </h1>
        <p className="text-base text-stone-600">
          Goats you bookmarked for quick comparison.
        </p>
      </div>

      {!isLoading && listings.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="No saved goats yet"
          description="Tap the heart icon on any goat listing to save it here."
          action={{ label: "Browse listings", href: "/listings" }}
        />
      ) : (
        <ListingGrid listings={listings} isLoading={isLoading} />
      )}
    </div>
  );
}
