"use client";

import { use } from "react";
import { useQuery } from "@tanstack/react-query";
import { Copy, MessageCircle, Download, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { Link } from "@/lib/i18n";
import { getFarmById, getListingById } from "@/lib/mock/api";
import { PassportCard } from "@/components/goat/passport-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function SellerPassportPreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const { data: listing, isLoading } = useQuery({
    queryKey: ["seller-passport", id],
    queryFn: () => getListingById(id),
  });

  const { data: farm } = useQuery({
    queryKey: ["seller-passport-farm", listing?.farmId],
    queryFn: () =>
      listing ? getFarmById(listing.farmId) : Promise.resolve(null),
    enabled: Boolean(listing),
  });

  if (isLoading) {
    return <Skeleton className="h-96 w-full rounded-xl" />;
  }

  if (!listing) {
    return (
      <div className="space-y-3">
        <p className="text-lg font-bold">Listing not found</p>
        <Link href="/sell/goats" className="text-primary underline">
          Back to My Goats
        </Link>
      </div>
    );
  }

  const passportUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/en/passport/${listing.shortId}`
      : `https://savkargoatfarm.in/en/passport/${listing.shortId}`;

  function handleCopy() {
    navigator.clipboard.writeText(passportUrl);
    toast.success("Passport link copied!");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/listings/${listing.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="size-4" />
          Back to listing
        </Link>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleCopy}
            className="min-h-11 gap-2 rounded-xl normal-case tracking-normal"
          >
            <Copy className="size-4" />
            Copy link
          </Button>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`Check out this verified Goat Passport: ${passportUrl}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-green-700 px-4 text-sm font-semibold text-white hover:bg-green-800"
          >
            <MessageCircle className="size-4" />
            Share on WhatsApp
          </a>
          <Button
            type="button"
            variant="outline"
            onClick={() => window.print()}
            className="min-h-11 gap-2 rounded-xl normal-case tracking-normal"
          >
            <Download className="size-4" />
            Download QR / Print
          </Button>
        </div>
      </div>

      <PassportCard
        listing={listing}
        farm={farm ?? null}
        shareUrl={passportUrl}
        showContact={false}
      />
    </div>
  );
}
