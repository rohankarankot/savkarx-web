"use client";

import type { MouseEvent } from "react";
import { PhoneCall, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { useMockStore } from "@/lib/mock/store";
import type { Listing } from "@/lib/mock/types";
import { cn } from "@/lib/utils";

interface ContactButtonsProps {
  listing: Listing;
  phone?: string;
  variant?: "icon" | "inline" | "stacked";
  className?: string;
}

export function ContactButtons({
  listing,
  phone = "+919822011223",
  variant = "inline",
  className,
}: ContactButtonsProps) {
  const logContactEvent = useMockStore((s) => s.logContactEvent);

  const cleanDigits = phone.replace(/[^0-9]/g, "");
  const waDigits = cleanDigits.startsWith("91")
    ? cleanDigits
    : `91${cleanDigits}`;
  const listingUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/en/listings/${listing.id}`
      : `https://savkargoatfarm.in/en/listings/${listing.id}`;
  const waMessage = encodeURIComponent(
    `Hi, I'm interested in this goat: ${listing.goat.breed} (${listing.goat.weightKg}kg, ₹${listing.totalPrice.toLocaleString("en-IN")}) — ${listingUrl}`
  );

  function handleCall(e: MouseEvent) {
    e.stopPropagation();
    logContactEvent(listing.id, listing.farmId, "call");
    toast.success("Call logged to your inquiries");
  }

  function handleWhatsApp(e: MouseEvent) {
    e.stopPropagation();
    logContactEvent(listing.id, listing.farmId, "whatsapp");
    toast.success("Opening WhatsApp...");
  }

  if (variant === "icon") {
    return (
      <div className={cn("grid grid-cols-2 gap-1.5", className)}>
        <a
          href={`tel:${phone}`}
          onClick={handleCall}
          aria-label={`Call seller about ${listing.goat.name}`}
          className="inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-stone-200 bg-transparent px-2 text-xs font-semibold text-stone-800 transition-colors hover:bg-stone-50 sm:bg-white"
        >
          <PhoneCall className="size-4 shrink-0 text-primary" />
          <span className="hidden sm:inline">Call</span>
        </a>
        <a
          href={`https://wa.me/${waDigits}?text=${waMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleWhatsApp}
          aria-label={`WhatsApp seller about ${listing.goat.name}`}
          className="inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-transparent bg-green-700 px-2 text-xs font-semibold text-white transition-colors hover:bg-green-800"
        >
          <MessageCircle className="size-4 shrink-0" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    );
  }

  return (
    <div
      className={cn(
        variant === "stacked"
          ? "flex flex-col gap-2.5"
          : "grid grid-cols-2 gap-2.5",
        className
      )}
    >
      <a
        href={`tel:${phone}`}
        onClick={handleCall}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 text-base font-semibold text-stone-900 transition-colors hover:bg-stone-50"
      >
        <PhoneCall className="size-4 shrink-0 text-primary" />
        <span>Call Seller</span>
      </a>
      <a
        href={`https://wa.me/${waDigits}?text=${waMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleWhatsApp}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-green-700 px-4 text-base font-semibold text-white transition-colors hover:bg-green-800"
      >
        <MessageCircle className="size-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
