"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Phone, MessageCircle, Star, PhoneCall } from "lucide-react";
import { Link } from "@/lib/i18n";
import { getContactEvents, getListings } from "@/lib/mock/api";
import type { ContactEvent } from "@/lib/mock/types";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ReviewForm } from "@/components/review/review-form";
import { EmptyState } from "@/components/shared/empty-state";
import { Skeleton } from "@/components/ui/skeleton";

export default function MyInquiriesPage() {
  const queryClient = useQueryClient();
  const [reviewTarget, setReviewTarget] = useState<ContactEvent | null>(null);

  const { data: events = [], isLoading } = useQuery({
    queryKey: ["contact-events"],
    queryFn: getContactEvents,
  });

  const { data: listings = [] } = useQuery({
    queryKey: ["all-listings-lookup"],
    queryFn: () => getListings({ includeAllStatuses: true }),
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900 sm:text-3xl">
          My Inquiries
        </h1>
        <p className="text-base text-stone-600">
          History of sellers you called or messaged on WhatsApp.
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full rounded-xl" />
          ))}
        </div>
      ) : events.length === 0 ? (
        <EmptyState
          icon={PhoneCall}
          title="No inquiries yet"
          description="Call or WhatsApp any seller to keep track of your conversations here."
          action={{ label: "Browse goats", href: "/listings" }}
        />
      ) : (
        <div className="space-y-3">
          {events.map((ev) => {
            const listing = listings.find((l) => l.id === ev.listingId);
            const Icon = ev.channel === "whatsapp" ? MessageCircle : Phone;
            return (
              <div
                key={ev.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <p className="text-base font-bold text-stone-900">
                      {ev.channel === "whatsapp" ? "I WhatsApp'd" : "I called"}{" "}
                      about{" "}
                      <Link
                        href={`/listings/${ev.listingId}`}
                        className="text-primary hover:underline"
                      >
                        {listing
                          ? `${listing.goat.breed} (${listing.goat.weightKg} kg · ₹${listing.totalPrice.toLocaleString("en-IN")})`
                          : ev.listingId}
                      </Link>
                    </p>
                    <p className="text-xs text-stone-500">
                      {ev.createdAt.slice(0, 10)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/listings/${ev.listingId}`}
                    className="inline-flex min-h-10 items-center rounded-xl border border-stone-200 px-3.5 text-sm font-semibold text-stone-800 hover:bg-stone-50"
                  >
                    View goat
                  </Link>
                  {!ev.hasReviewed && (
                    <Button
                      size="sm"
                      onClick={() => setReviewTarget(ev)}
                      className="min-h-10 gap-1.5 rounded-xl bg-amber-500 text-stone-950 normal-case tracking-normal hover:bg-amber-400"
                    >
                      <Star className="size-3.5" />
                      Leave a review
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Dialog
        open={Boolean(reviewTarget)}
        onOpenChange={(open) => !open && setReviewTarget(null)}
      >
        <DialogContent className="rounded-2xl bg-white">
          <DialogHeader>
            <DialogTitle>Leave a Review</DialogTitle>
          </DialogHeader>
          {reviewTarget && (
            <ReviewForm
              farmId={reviewTarget.farmId}
              listingId={reviewTarget.listingId}
              onSuccess={() => {
                setReviewTarget(null);
                queryClient.invalidateQueries({ queryKey: ["contact-events"] });
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
