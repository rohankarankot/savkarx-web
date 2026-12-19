"use client";

import { useState } from "react";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import type { Farm, Listing, Review } from "@/lib/mock/types";
import { VerificationBadge } from "@/components/goat/verification-badge";
import { StarRating } from "@/components/review/star-rating";
import { ListingGrid } from "@/components/listing/listing-grid";
import { ReviewList } from "@/components/review/review-list";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

export function FarmProfileClient({
  farm,
  listings,
  reviews,
}: {
  farm: Farm;
  listings: Listing[];
  reviews: Review[];
}) {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const waDigits = farm.phone.replace(/[^0-9]/g, "");

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-6 pb-28 sm:px-6 md:pb-12">
      {/* Cover Banner */}
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
        <div className="h-40 w-full bg-stone-200 sm:h-56">
          <img
            src={farm.coverImage}
            alt={farm.name}
            className="size-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-extrabold text-stone-900 sm:text-3xl">
                {farm.name}
              </h1>
              <VerificationBadge tier={farm.verificationTier} size="md" />
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-stone-600">
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-4 text-stone-400" />
                {farm.village}, {farm.district}, {farm.state}
              </span>
              <span>Member since {farm.memberSince.slice(0, 4)}</span>
            </div>
            <StarRating rating={farm.rating} count={reviews.length} />
          </div>

          <div className="hidden gap-2.5 sm:flex">
            <a
              href={`tel:${farm.phone}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 text-sm font-semibold text-stone-900 hover:bg-stone-50"
            >
              <Phone className="size-4 text-primary" />
              Call
            </a>
            <a
              href={`https://wa.me/${waDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-green-700 px-5 text-sm font-semibold text-white hover:bg-green-800"
            >
              <MessageCircle className="size-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* About */}
      <section className="rounded-xl border border-stone-200 bg-white p-5">
        <h2 className="text-lg font-bold text-stone-900">About this farm</h2>
        <p className="mt-2 text-base text-stone-700">{farm.description}</p>
        <p className="mt-2 text-sm text-stone-500">Address: {farm.address}</p>
      </section>

      {/* Gallery */}
      {farm.gallery.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">Farm Gallery</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {farm.gallery.map((imgUrl, idx) => (
              <button
                key={imgUrl}
                type="button"
                onClick={() => setLightboxImage(imgUrl)}
                className="aspect-[4/3] overflow-hidden rounded-xl border border-stone-200 bg-stone-100"
              >
                <img
                  src={imgUrl}
                  alt={`${farm.name} photo ${idx + 1}`}
                  className="size-full object-cover transition-transform hover:scale-105"
                />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Active Listings */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-stone-900">
          Active Goats ({listings.length})
        </h2>
        <ListingGrid
          listings={listings}
          emptyTitle="No active goats right now"
          emptyDescription="Check back soon or browse goats from nearby farms."
        />
      </section>

      {/* Reviews */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-stone-900">
            Buyer Reviews ({reviews.length})
          </h2>
          <StarRating rating={farm.rating} count={reviews.length} />
        </div>
        <ReviewList reviews={reviews} />
      </section>

      {/* Lightbox Dialog */}
      <Dialog
        open={Boolean(lightboxImage)}
        onOpenChange={(open) => !open && setLightboxImage(null)}
      >
        <DialogContent className="max-w-3xl bg-white p-2">
          <DialogTitle className="sr-only">{farm.name} photo</DialogTitle>
          {lightboxImage && (
            <img
              src={lightboxImage}
              alt={farm.name}
              className="max-h-[80vh] w-full rounded-xl object-contain"
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Sticky Mobile Contact Bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2.5 border-t border-stone-200 bg-white/95 p-3 backdrop-blur sm:hidden">
        <a
          href={`tel:${farm.phone}`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white text-base font-semibold text-stone-900"
        >
          <Phone className="size-4 text-primary" />
          Call
        </a>
        <a
          href={`https://wa.me/${waDigits}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-green-700 text-base font-semibold text-white"
        >
          <MessageCircle className="size-4" />
          WhatsApp
        </a>
      </div>
    </main>
  );
}
