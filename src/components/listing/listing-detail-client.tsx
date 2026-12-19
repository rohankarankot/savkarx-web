"use client";

import { useState } from "react";
import { Flag, FileBadge2, MapPin, Mars, Play, ChevronRight, Venus } from "lucide-react";
import { toast } from "sonner";
import { Link } from "@/lib/i18n";
import { submitReport } from "@/lib/mock/api";
import type { Farm, Listing } from "@/lib/mock/types";
import { VerificationBadge } from "@/components/goat/verification-badge";
import { StatusPill } from "@/components/listing/status-pill";
import { HealthRecordsList } from "@/components/goat/health-records-list";
import { ContactButtons } from "@/components/listing/contact-buttons";
import { StarRating } from "@/components/review/star-rating";
import { ListingCard } from "@/components/listing/listing-card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface ListingDetailClientProps {
  listing: Listing;
  farm: Farm | null;
  similarListings: Listing[];
}

const REPORT_REASONS = [
  "Incorrect weight or price",
  "Duplicate or fake photos",
  "Goat already sold",
  "Suspected scam or spam",
];

export function ListingDetailClient({
  listing,
  farm,
  similarListings,
}: ListingDetailClientProps) {
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState(REPORT_REASONS[0]);
  const [reportDetails, setReportDetails] = useState("");
  const [reporting, setReporting] = useState(false);

  const activeMedia = listing.goat.media[activeMediaIdx] ?? listing.goat.media[0];

  async function handleReportSubmit() {
    setReporting(true);
    await submitReport({
      listingId: listing.id,
      reason: reportReason,
      details: reportDetails,
    });
    setReporting(false);
    setReportOpen(false);
    setReportDetails("");
    toast.success("Report submitted. Our team will review it.");
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 pb-28 sm:px-6 md:pb-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-stone-500"
      >
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <ChevronRight className="size-3.5" />
        <Link href="/listings" className="hover:text-primary">
          Listings
        </Link>
        <ChevronRight className="size-3.5" />
        <Link
          href={`/listings?breed=${listing.goat.breedSlug}`}
          className="hover:text-primary"
        >
          {listing.goat.breed}
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="font-medium text-stone-900">{listing.goat.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left: Gallery & Details */}
        <div className="space-y-6 lg:col-span-2">
          {/* Media Gallery */}
          <div className="space-y-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
              {activeMedia?.type === "video" ? (
                <video
                  src={activeMedia.url}
                  controls
                  className="size-full object-cover"
                />
              ) : (
                <img
                  src={activeMedia?.url ?? ""}
                  alt={`${listing.goat.breed} — ${listing.goat.name}`}
                  className="size-full object-cover"
                />
              )}
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <VerificationBadge tier={listing.verificationTier} size="md" />
                <StatusPill status={listing.status} />
              </div>
            </div>

            {listing.goat.media.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {listing.goat.media.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveMediaIdx(idx)}
                    className={cn(
                      "relative size-20 shrink-0 overflow-hidden rounded-lg border-2 bg-stone-100",
                      idx === activeMediaIdx
                        ? "border-primary"
                        : "border-transparent opacity-75 hover:opacity-100"
                    )}
                  >
                    {m.type === "video" ? (
                      <div className="flex size-full flex-col items-center justify-center bg-stone-900 text-white">
                        <Play className="size-5 fill-white" />
                        <span className="text-[10px]">Video</span>
                      </div>
                    ) : (
                      <img
                        src={m.url}
                        alt={m.caption ?? `Photo ${idx + 1}`}
                        className="size-full object-cover"
                      />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title & Price (Mobile-visible) */}
          <div className="space-y-3 rounded-xl border border-stone-200 bg-white p-5">
            <h1 className="flex flex-wrap items-center gap-x-2 text-2xl font-extrabold text-stone-900 sm:text-3xl">
              <span>{listing.goat.breed}</span>
              <span
                aria-label={listing.goat.gender}
                title={listing.goat.gender}
                className="inline-flex items-center capitalize"
              >
                {listing.goat.gender === "male" ? (
                  <Mars className="size-6 text-primary sm:hidden" aria-hidden="true" />
                ) : (
                  <Venus className="size-6 text-pink-600 sm:hidden" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{listing.goat.gender}</span>
              </span>
              <span>
                · {listing.goat.ageMonths} months · {listing.goat.weightKg} kg
              </span>
            </h1>

            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-extrabold text-primary">
                ₹{listing.totalPrice.toLocaleString("en-IN")}
              </span>
              <span className="rounded-lg bg-green-50 px-2.5 py-1 text-sm font-semibold text-green-800">
                ₹{listing.pricePerKg}/kg based on weight
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-stone-600">
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-4 text-stone-400" />
                {listing.district}, {listing.state} ({listing.distanceKm} km away)
              </span>
              <span>Color: {listing.goat.color}</span>
              <span>Horns: {listing.goat.hornType}</span>
            </div>

            <p className="pt-2 text-base leading-relaxed text-stone-700">
              {listing.goat.description}
            </p>
          </div>

          {/* Health Records */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-stone-900">
                Health & Vaccination Records
              </h2>
              <Link
                href={`/passport/${listing.shortId}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                <FileBadge2 className="size-4" />
                View Goat Passport
              </Link>
            </div>
            <HealthRecordsList records={listing.goat.healthRecords} />
          </section>
        </div>

        {/* Right: Desktop Contact & Seller Card */}
        <aside className="space-y-4">
          <div className="hidden space-y-4 rounded-xl border border-stone-200 bg-white p-5 lg:block">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Total Price
              </p>
              <p className="text-3xl font-extrabold text-primary">
                ₹{listing.totalPrice.toLocaleString("en-IN")}
              </p>
              <p className="text-sm text-stone-600">
                ₹{listing.pricePerKg}/kg · {listing.goat.weightKg} kg
              </p>
            </div>
            <ContactButtons
              listing={listing}
              phone={farm?.phone}
              variant="stacked"
            />
            <Link
              href={`/passport/${listing.shortId}`}
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-primary/30 bg-green-50 px-4 text-sm font-semibold text-primary transition-colors hover:bg-green-100"
            >
              <FileBadge2 className="size-4" />
              View Goat Passport ({listing.shortId})
            </Link>
          </div>

          {/* Seller Card */}
          {farm && (
            <div className="space-y-3 rounded-xl border border-stone-200 bg-white p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Seller Farm
                  </p>
                  <Link
                    href={`/farms/${farm.id}`}
                    className="text-lg font-bold text-stone-900 hover:text-primary hover:underline"
                  >
                    {farm.name}
                  </Link>
                </div>
                <VerificationBadge tier={farm.verificationTier} size="sm" />
              </div>

              <StarRating rating={farm.rating} count={farm.reviewCount} />

              <p className="text-sm text-stone-600">
                {farm.village}, {farm.district} · Member since{" "}
                {farm.memberSince.slice(0, 4)}
              </p>

              <Link
                href={`/farms/${farm.id}`}
                className="inline-flex min-h-10 items-center text-sm font-semibold text-primary hover:underline"
              >
                Visit farm profile →
              </Link>
            </div>
          )}

          {/* Mobile Passport CTA */}
          <Link
            href={`/passport/${listing.shortId}`}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-primary/30 bg-green-50 px-4 text-sm font-semibold text-primary lg:hidden"
          >
            <FileBadge2 className="size-4" />
            View Goat Passport ({listing.shortId})
          </Link>

          {/* Report Listing */}
          <Dialog open={reportOpen} onOpenChange={setReportOpen}>
            <DialogTrigger
              render={
                <Button
                  variant="ghost"
                  className="min-h-11 w-full gap-2 rounded-xl text-stone-500 normal-case tracking-normal hover:text-destructive"
                >
                  <Flag className="size-4" />
                  Report this listing
                </Button>
              }
            />
            <DialogContent className="rounded-2xl bg-white">
              <DialogHeader>
                <DialogTitle>Report Listing</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <RadioGroup
                  value={reportReason}
                  onValueChange={(v) => setReportReason(String(v))}
                  className="space-y-2"
                >
                  {REPORT_REASONS.map((r) => (
                    <label
                      key={r}
                      className="flex min-h-10 cursor-pointer items-center gap-2.5 text-sm"
                    >
                      <RadioGroupItem value={r} />
                      <span>{r}</span>
                    </label>
                  ))}
                </RadioGroup>
                <Textarea
                  value={reportDetails}
                  onChange={(e) => setReportDetails(e.target.value)}
                  placeholder="Optional details..."
                  rows={3}
                  className="rounded-xl"
                />
                <Button
                  onClick={handleReportSubmit}
                  disabled={reporting}
                  className="min-h-11 w-full rounded-xl normal-case tracking-normal"
                >
                  {reporting ? "Submitting..." : "Submit Report"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </aside>
      </div>

      {/* Similar Listings */}
      {similarListings.length > 0 && (
        <section className="mt-10 space-y-4">
          <h2 className="text-xl font-bold text-stone-900">Similar Goats</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {similarListings.map((item) => (
              <ListingCard key={item.id} listing={item} />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Bottom Action Bar (Mobile) */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-stone-200 bg-white/95 p-3 backdrop-blur lg:hidden">
        <ContactButtons
          listing={listing}
          phone={farm?.phone}
          variant="inline"
        />
      </div>
    </main>
  );
}
