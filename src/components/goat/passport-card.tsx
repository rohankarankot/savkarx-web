"use client";

import QRCode from "react-qr-code";
import { CheckCircle2, Printer, MapPin } from "lucide-react";
import type { Farm, Listing, WeightPoint } from "@/lib/mock/types";
import { VerificationBadge } from "@/components/goat/verification-badge";
import { HealthRecordsList } from "@/components/goat/health-records-list";
import { ContactButtons } from "@/components/listing/contact-buttons";
import { StarRating } from "@/components/review/star-rating";
import { Button } from "@/components/ui/button";

function WeightMiniChart({ points }: { points: WeightPoint[] }) {
  if (points.length < 2) return null;
  const weights = points.map((p) => p.weightKg);
  const minW = Math.min(...weights) - 2;
  const maxW = Math.max(...weights) + 2;
  const span = Math.max(1, maxW - minW);

  const width = 260;
  const height = 72;
  const padX = 16;
  const padY = 12;

  const coords = points.map((p, idx) => {
    const x =
      padX + (idx / (points.length - 1)) * (width - padX * 2);
    const y =
      height - padY - ((p.weightKg - minW) / span) * (height - padY * 2);
    return { x, y, ...p };
  });

  const polylinePoints = coords.map((c) => `${c.x},${c.y}`).join(" ");

  return (
    <div className="rounded-xl border border-stone-200 bg-stone-50 p-3">
      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-stone-500">
        Weight History
      </p>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-20 w-full"
        role="img"
        aria-label="Goat weight history chart"
      >
        <polyline
          fill="none"
          stroke="#166534"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polylinePoints}
        />
        {coords.map((c) => (
          <g key={c.date}>
            <circle cx={c.x} cy={c.y} r="4" fill="#F59E0B" stroke="#166534" strokeWidth="1.5" />
          </g>
        ))}
      </svg>
      <div className="flex justify-between text-xs text-stone-600">
        {coords.map((c) => (
          <span key={c.date}>
            {c.date.slice(5)}: <strong>{c.weightKg}kg</strong>
          </span>
        ))}
      </div>
    </div>
  );
}

export function PassportCard({
  listing,
  farm,
  shareUrl,
  showContact = true,
}: {
  listing: Listing;
  farm: Farm | null;
  shareUrl: string;
  showContact?: boolean;
}) {
  const primaryPhoto =
    listing.goat.media.find((m) => m.isPrimary && m.type === "image")?.url ??
    listing.goat.media[0]?.url ??
    "https://picsum.photos/seed/passport/800/800";

  return (
    <article className="mx-auto max-w-3xl overflow-hidden rounded-2xl border-2 border-primary/30 bg-white shadow-sm print:border print:shadow-none">
      {/* Certificate Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-green-200 bg-green-50 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-white">
            <CheckCircle2 className="size-6" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-primary sm:text-xl">
              Savkar Goat Passport
            </h1>
            <p className="text-xs font-semibold text-stone-600">
              ID: {listing.shortId}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <VerificationBadge tier={listing.verificationTier} size="md" />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="no-print min-h-10 gap-1.5 rounded-lg bg-white normal-case tracking-normal"
          >
            <Printer className="size-4" />
            Print
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="space-y-6 p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="aspect-square overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
            <img
              src={primaryPhoto}
              alt={`${listing.goat.breed} — ${listing.goat.name}`}
              className="size-full object-cover"
            />
          </div>

          <div className="space-y-4 sm:col-span-2">
            <div>
              <h2 className="text-2xl font-extrabold text-stone-900">
                {listing.goat.name} · {listing.goat.breed}
              </h2>
              <p className="text-xl font-extrabold text-primary">
                ₹{listing.totalPrice.toLocaleString("en-IN")}{" "}
                <span className="text-sm font-medium text-stone-500">
                  (₹{listing.pricePerKg}/kg)
                </span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-sm sm:grid-cols-3">
              <div className="rounded-lg bg-stone-50 p-2.5">
                <p className="text-xs text-stone-500">Breed</p>
                <p className="font-semibold text-stone-900">{listing.goat.breed}</p>
              </div>
              <div className="rounded-lg bg-stone-50 p-2.5">
                <p className="text-xs text-stone-500">Gender</p>
                <p className="font-semibold capitalize text-stone-900">{listing.goat.gender}</p>
              </div>
              <div className="rounded-lg bg-stone-50 p-2.5">
                <p className="text-xs text-stone-500">Age</p>
                <p className="font-semibold text-stone-900">{listing.goat.ageMonths} months</p>
              </div>
              <div className="rounded-lg bg-stone-50 p-2.5">
                <p className="text-xs text-stone-500">Weight</p>
                <p className="font-semibold text-stone-900">{listing.goat.weightKg} kg</p>
              </div>
              <div className="rounded-lg bg-stone-50 p-2.5">
                <p className="text-xs text-stone-500">Color</p>
                <p className="font-semibold text-stone-900">{listing.goat.color}</p>
              </div>
              <div className="rounded-lg bg-stone-50 p-2.5">
                <p className="text-xs text-stone-500">Horns</p>
                <p className="font-semibold text-stone-900">{listing.goat.hornType}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Weight History Mini-Chart */}
        <WeightMiniChart points={listing.goat.weightHistory} />

        {/* Vaccination & Health Records */}
        <div className="space-y-2">
          <h3 className="text-base font-bold text-stone-900">
            Vaccination & Health Records
          </h3>
          <HealthRecordsList records={listing.goat.healthRecords} />
        </div>

        {/* Farm & QR Block */}
        <div className="grid grid-cols-1 items-center gap-4 rounded-xl border border-stone-200 bg-stone-50 p-4 sm:grid-cols-3">
          <div className="space-y-1.5 sm:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Verified Farm
            </p>
            <p className="text-lg font-bold text-stone-900">
              {farm?.name ?? "Savkar Partner Farm"}
            </p>
            <p className="inline-flex items-center gap-1 text-sm text-stone-600">
              <MapPin className="size-4 text-stone-400" />
              {farm ? `${farm.village}, ${farm.district}` : listing.district}
            </p>
            {farm && (
              <div className="pt-1">
                <StarRating rating={farm.rating} count={farm.reviewCount} />
              </div>
            )}
          </div>

          <div className="flex flex-col items-center justify-center gap-1.5 rounded-xl bg-white p-3">
            <QRCode value={shareUrl} size={96} />
            <span className="text-[11px] font-medium text-stone-500">
              Scan to verify passport
            </span>
          </div>
        </div>

        {/* Footer CTA */}
        {showContact && (
          <div className="no-print space-y-2 border-t border-stone-200 pt-4">
            <p className="text-center text-sm font-semibold text-stone-700">
              I&apos;m interested → Contact seller directly
            </p>
            <ContactButtons
              listing={listing}
              phone={farm?.phone}
              variant="inline"
            />
          </div>
        )}
      </div>
    </article>
  );
}
