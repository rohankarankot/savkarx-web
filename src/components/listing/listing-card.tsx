"use client";

import type { MouseEvent } from "react";
import { Heart, MapPin, Mars, Play, Star, Venus } from "lucide-react";
import { toast } from "sonner";
import { Link } from "@/lib/i18n";
import { SEED_FARMS } from "@/lib/mock/data";
import { useMockStore } from "@/lib/mock/store";
import type { Listing } from "@/lib/mock/types";
import { VerificationBadge } from "@/components/goat/verification-badge";
import { ContactButtons } from "@/components/listing/contact-buttons";
import { cn } from "@/lib/utils";

interface ListingCardProps {
  listing: Listing;
  variant?: "grid" | "compact";
}

export function ListingCard({ listing, variant = "grid" }: ListingCardProps) {
  const savedIds = useMockStore((s) => s.savedListingIds);
  const toggleSaved = useMockStore((s) => s.toggleSavedListing);
  const isSaved = savedIds.includes(listing.id);

  const farm = SEED_FARMS.find((f) => f.id === listing.farmId);
  const primaryImage =
    listing.goat.media.find((m) => m.isPrimary && m.type === "image")?.url ??
    listing.goat.media[0]?.url ??
    "https://picsum.photos/seed/goat-fallback/800/800";
  const hasVideo = listing.goat.media.some((m) => m.type === "video");

  function handleSave(e: MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    toggleSaved(listing.id);
    toast.success(isSaved ? "Removed from saved" : "Saved to your list");
  }

  return (
    <div
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md",
        variant === "compact" && "text-sm"
      )}
    >
      {/* Square image + overlays */}
      <div className="relative aspect-square w-full overflow-hidden bg-stone-100">
        <Link href={`/listings/${listing.id}`} className="block size-full">
          <img
            src={primaryImage}
            alt={`${listing.goat.breed} ${listing.goat.gender} goat — ${listing.goat.name}`}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Top-left Verification Badge */}
        <div className="pointer-events-none absolute top-2 left-2">
          <VerificationBadge tier={listing.verificationTier} size="sm" />
        </div>

        {/* Top-right Save Button */}
        <button
          type="button"
          onClick={handleSave}
          aria-label={isSaved ? "Unsave listing" : "Save listing"}
          className="absolute top-2 right-2 flex size-9 items-center justify-center rounded-full bg-white/90 text-stone-700 shadow-sm transition-colors hover:bg-white"
        >
          <Heart
            className={cn(
              "size-4",
              isSaved ? "fill-red-500 text-red-500" : "text-stone-600"
            )}
          />
        </button>

        {/* Bottom-left Video indicator */}
        {hasVideo && (
          <span className="pointer-events-none absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-stone-900/75 px-2 py-0.5 text-xs font-medium text-white">
            <Play className="size-3 fill-white" />
            Video
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between gap-2.5 p-3">
        <Link href={`/listings/${listing.id}`} className="block space-y-1.5">
          {/* Breed + Gender pill */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-md bg-stone-100 px-2 py-0.5 text-xs font-semibold text-stone-800">
              {listing.goat.breed}
            </span>
            <span
              aria-label={listing.goat.gender}
              title={listing.goat.gender}
              className={cn(
                "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium capitalize",
                listing.goat.gender === "female"
                  ? "bg-pink-50 text-pink-600"
                  : "bg-green-50 text-green-800"
              )}
            >
              {listing.goat.gender === "male" ? (
                <Mars className="size-3.5 sm:hidden" aria-hidden="true" />
              ) : (
                <Venus className="size-3.5 text-pink-600 sm:hidden" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{listing.goat.gender}</span>
            </span>
          </div>

          {/* Weight + Age */}
          <p className="text-sm font-medium text-stone-700">
            {listing.goat.weightKg} kg · {listing.goat.ageMonths} months
          </p>

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-primary sm:text-xl">
              ₹{listing.totalPrice.toLocaleString("en-IN")}
            </span>
            <span className="text-xs font-medium text-stone-500">
              ₹{listing.pricePerKg}/kg
            </span>
          </div>

          {/* District + Distance + Rating */}
          <div className="flex items-center justify-between gap-2 text-xs text-stone-600">
            <span className="inline-flex items-center gap-1 truncate">
              <MapPin className="size-3.5 shrink-0 text-stone-400" />
              {listing.district} · {listing.distanceKm} km
            </span>
            {farm && (
              <span className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-stone-800">
                <Star className="size-3.5 fill-amber-400 text-amber-400" />
                {farm.rating.toFixed(1)}
              </span>
            )}
          </div>
        </Link>

        {/* Contact buttons (outside Link to avoid nested <a>) */}
        {variant === "grid" && (
          <ContactButtons
            listing={listing}
            phone={farm?.phone}
            variant="icon"
          />
        )}
      </div>
    </div>
  );
}
