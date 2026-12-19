"use client";

import { useQuery } from "@tanstack/react-query";
import {
  Plus,
  Eye,
  PhoneCall,
  Star,
  Store,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { Link } from "@/lib/i18n";
import { getFarmById, getListings } from "@/lib/mock/api";
import { useMockAuth } from "@/lib/mock/auth";
import { StatusPill } from "@/components/listing/status-pill";
import { VerificationBadge } from "@/components/goat/verification-badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function SellerDashboardPage() {
  const { user } = useMockAuth();
  const sellerId = user?.id ?? "user-ramesh";
  const farmId = user?.farmId ?? "farm-1";

  const { data: myListings = [], isLoading } = useQuery({
    queryKey: ["seller-listings", sellerId],
    queryFn: () => getListings({ sellerId, includeAllStatuses: true }),
  });

  const { data: farm } = useQuery({
    queryKey: ["seller-farm", farmId],
    queryFn: () => getFarmById(farmId),
  });

  const activeCount = myListings.filter((l) => l.status === "active").length;
  const totalViews = myListings.reduce((sum, l) => sum + l.views, 0);
  const totalContacts = myListings.reduce(
    (sum, l) => sum + l.contactsCount,
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-stone-900 sm:text-3xl">
            Seller Dashboard
          </h1>
          <p className="text-base text-stone-600">
            Welcome back, {user?.name ?? "Ramesh Patil"}
          </p>
        </div>
        <Link
          href="/sell/goats/new"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-500 px-5 text-base font-bold text-stone-950 transition-colors hover:bg-amber-400"
        >
          <Plus className="size-5" />
          Add new goat
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <Store className="mb-2 size-5 text-primary" />
          <p className="text-2xl font-extrabold text-stone-900">
            {isLoading ? "—" : activeCount}
          </p>
          <p className="text-sm text-stone-600">Active listings</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <Eye className="mb-2 size-5 text-primary" />
          <p className="text-2xl font-extrabold text-stone-900">
            {isLoading ? "—" : totalViews}
          </p>
          <p className="text-sm text-stone-600">Total views</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <PhoneCall className="mb-2 size-5 text-primary" />
          <p className="text-2xl font-extrabold text-stone-900">
            {isLoading ? "—" : totalContacts}
          </p>
          <p className="text-sm text-stone-600">Total contacts</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <Star className="mb-2 size-5 text-amber-500" />
          <p className="text-2xl font-extrabold text-stone-900">
            {farm ? farm.rating.toFixed(1) : "4.8"}
          </p>
          <p className="text-sm text-stone-600">Avg rating</p>
        </div>
      </div>

      {/* Verification Tier Card */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-green-200 bg-green-50 p-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-5 text-primary" />
            <span className="font-bold text-stone-900">
              Current Verification Tier
            </span>
            <VerificationBadge tier={user?.verificationTier ?? "google"} />
          </div>
          <p className="text-sm text-stone-700">
            Upgrade to Farm ✓ or Vet ✓✓ verification to get 2× more buyer
            trust.
          </p>
        </div>
        <Link
          href="/sell/verification"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-primary px-5 text-sm font-semibold text-white hover:bg-primary/90"
        >
          Upgrade
          <ArrowRight className="size-4" />
        </Link>
      </div>

      {/* Your Goats Summary */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-stone-900">Your Goats</h2>
          <Link
            href="/sell/goats"
            className="text-sm font-semibold text-primary hover:underline"
          >
            Manage all →
          </Link>
        </div>

        {isLoading ? (
          <Skeleton className="h-48 w-full rounded-xl" />
        ) : (
          <div className="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
            {myListings.slice(0, 5).map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 p-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.goat.media[0]?.url ?? ""}
                    alt={item.goat.name}
                    className="size-12 rounded-lg object-cover bg-stone-100"
                  />
                  <div>
                    <p className="font-bold text-stone-900">
                      {item.goat.name} · {item.goat.breed}
                    </p>
                    <p className="text-sm text-stone-600">
                      {item.goat.weightKg} kg · ₹
                      {item.totalPrice.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <StatusPill status={item.status} />
                  <Link
                    href={`/sell/goats/${item.id}/edit`}
                    className="inline-flex min-h-10 items-center rounded-lg border border-stone-200 px-3 text-sm font-semibold text-stone-800 hover:bg-stone-50"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
