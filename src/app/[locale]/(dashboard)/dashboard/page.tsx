"use client";

import { useQuery } from "@tanstack/react-query";
import { Bookmark, Bell, PhoneCall, AlertCircle } from "lucide-react";
import { Link } from "@/lib/i18n";
import { getAlerts, getContactEvents, getListings } from "@/lib/mock/api";
import { useMockAuth } from "@/lib/mock/auth";
import { useMockStore } from "@/lib/mock/store";
import { ListingGrid } from "@/components/listing/listing-grid";

export default function BuyerDashboardPage() {
  const { user } = useMockAuth();
  const savedIds = useMockStore((s) => s.savedListingIds);

  const { data: listings = [], isLoading: loadingListings } = useQuery({
    queryKey: ["dashboard-recommended"],
    queryFn: () => getListings(),
  });

  const { data: alerts = [] } = useQuery({
    queryKey: ["alerts"],
    queryFn: getAlerts,
  });

  const { data: contacts = [] } = useQuery({
    queryKey: ["contact-events"],
    queryFn: getContactEvents,
  });

  const activeAlertsCount = alerts.filter((a) => a.isActive).length;
  const recommended = listings.slice(0, 4);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900 sm:text-3xl">
          Namaskar, {user?.name ?? "Farmer"}
        </h1>
        <p className="text-base text-stone-600">
          Your saved goats, price alerts, and recent inquiries.
        </p>
      </div>

      {/* Finish Profile Banner */}
      {!user?.phone && (
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 size-5 shrink-0 text-amber-700" />
            <div>
              <p className="font-bold text-stone-900">Finish your profile</p>
              <p className="text-sm text-stone-700">
                Add your phone number so sellers can reach you faster.
              </p>
            </div>
          </div>
          <Link
            href="/profile"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 px-5 text-sm font-semibold text-stone-950 hover:bg-amber-400"
          >
            Add Phone
          </Link>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        <Link
          href="/saved"
          className="rounded-xl border border-stone-200 bg-white p-4 transition-colors hover:border-primary/40"
        >
          <Bookmark className="mb-2 size-5 text-primary" />
          <p className="text-2xl font-extrabold text-stone-900">
            {savedIds.length}
          </p>
          <p className="text-xs font-medium text-stone-600 sm:text-sm">
            Saved goats
          </p>
        </Link>
        <Link
          href="/alerts"
          className="rounded-xl border border-stone-200 bg-white p-4 transition-colors hover:border-primary/40"
        >
          <Bell className="mb-2 size-5 text-primary" />
          <p className="text-2xl font-extrabold text-stone-900">
            {activeAlertsCount}
          </p>
          <p className="text-xs font-medium text-stone-600 sm:text-sm">
            Active alerts
          </p>
        </Link>
        <Link
          href="/my-inquiries"
          className="rounded-xl border border-stone-200 bg-white p-4 transition-colors hover:border-primary/40"
        >
          <PhoneCall className="mb-2 size-5 text-primary" />
          <p className="text-2xl font-extrabold text-stone-900">
            {contacts.length}
          </p>
          <p className="text-xs font-medium text-stone-600 sm:text-sm">
            Inquiries
          </p>
        </Link>
      </div>

      {/* Recommended */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-stone-900">
            Recommended for you
          </h2>
          <Link
            href="/listings"
            className="text-sm font-semibold text-primary hover:underline"
          >
            Browse all →
          </Link>
        </div>
        <ListingGrid listings={recommended} isLoading={loadingListings} />
      </section>

      {/* Recent Contact Activity */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-stone-900">
            Recent contact activity
          </h2>
          <Link
            href="/my-inquiries"
            className="text-sm font-semibold text-primary hover:underline"
          >
            View all →
          </Link>
        </div>
        <div className="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
          {contacts.slice(0, 3).map((ce) => (
            <Link
              key={ce.id}
              href={`/listings/${ce.listingId}`}
              className="flex items-center justify-between gap-3 p-4 hover:bg-stone-50"
            >
              <div>
                <p className="text-sm font-semibold text-stone-900">
                  {ce.channel === "whatsapp" ? "I WhatsApp'd" : "I called"} on{" "}
                  <span className="text-primary">{ce.listingId}</span>
                </p>
                <p className="text-xs text-stone-500">
                  {ce.createdAt.slice(0, 10)}
                </p>
              </div>
              <span className="text-xs font-semibold text-primary">
                View goat →
              </span>
            </Link>
          ))}
          {contacts.length === 0 && (
            <p className="p-4 text-sm text-stone-500">
              No inquiries yet. Call or WhatsApp a seller from any listing.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
