import { SearchX } from "lucide-react";
import type { Listing } from "@/lib/mock/types";
import { ListingCard } from "@/components/listing/listing-card";
import { ListingGridSkeleton } from "@/components/shared/loading-skeleton";
import { EmptyState } from "@/components/shared/empty-state";

interface ListingGridProps {
  listings: Listing[];
  isLoading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  onClearFilters?: () => void;
}

export function ListingGrid({
  listings,
  isLoading = false,
  emptyTitle = "No goats match your filters",
  emptyDescription = "Try widening your weight or price range, or clear all filters to see all available goats.",
  onClearFilters,
}: ListingGridProps) {
  if (isLoading) {
    return <ListingGridSkeleton />;
  }

  if (listings.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title={emptyTitle}
        description={emptyDescription}
        action={
          onClearFilters
            ? { label: "Clear filters", onClick: onClearFilters }
            : { label: "Browse all goats", href: "/listings" }
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
      {listings.map((listing) => (
        <ListingCard key={listing.id} listing={listing} />
      ))}
    </div>
  );
}
