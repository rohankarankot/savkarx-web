"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Plus,
  Pencil,
  Eye,
  Trash2,
  RefreshCw,
  FileBadge2,
  Store,
} from "lucide-react";
import { toast } from "sonner";
import { Link } from "@/lib/i18n";
import {
  deleteListingById,
  getListings,
  renewListingById,
} from "@/lib/mock/api";
import { useMockAuth } from "@/lib/mock/auth";
import type { Listing, ListingStatus } from "@/lib/mock/types";
import { StatusPill } from "@/components/listing/status-pill";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";

const STATUS_TABS: Array<"all" | ListingStatus> = [
  "all",
  "active",
  "draft",
  "sold",
  "expired",
];

export default function SellerGoatsPage() {
  const { user } = useMockAuth();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<"all" | ListingStatus>("all");
  const [deleteTarget, setDeleteTarget] = useState<Listing | null>(null);

  const sellerId = user?.id ?? "user-ramesh";
  const { data: listings = [], isLoading } = useQuery({
    queryKey: ["seller-listings", sellerId],
    queryFn: () => getListings({ sellerId, includeAllStatuses: true }),
  });

  const filtered =
    tab === "all" ? listings : listings.filter((l) => l.status === tab);

  async function handleRenew(id: string) {
    await renewListingById(id);
    toast.success("Listing renewed for 30 days");
    queryClient.invalidateQueries({ queryKey: ["seller-listings"] });
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    await deleteListingById(deleteTarget.id);
    setDeleteTarget(null);
    toast.success("Listing deleted");
    queryClient.invalidateQueries({ queryKey: ["seller-listings"] });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-stone-900 sm:text-3xl">
            My Goats
          </h1>
          <p className="text-base text-stone-600">
            Manage your active, draft, sold, and expired listings.
          </p>
        </div>
        <Link
          href="/sell/goats/new"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-500 px-5 text-sm font-bold text-stone-950 hover:bg-amber-400"
        >
          <Plus className="size-4" />
          Add Goat
        </Link>
      </div>

      <Tabs
        value={tab}
        onValueChange={(v) => setTab((v as "all" | ListingStatus) ?? "all")}
      >
        <TabsList className="flex w-full overflow-x-auto bg-stone-100 p-1 sm:w-fit">
          {STATUS_TABS.map((s) => (
            <TabsTrigger
              key={s}
              value={s}
              className="min-h-9 capitalize px-4"
            >
              {s}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {isLoading ? (
        <Skeleton className="h-64 w-full rounded-xl" />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Store}
          title="No goats in this status"
          description="Add a new goat listing to start receiving direct buyer inquiries."
          action={{ label: "Add new goat", href: "/sell/goats/new" }}
        />
      ) : (
        <>
          {/* Mobile Cards */}
          <div className="space-y-3 md:hidden">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="space-y-3 rounded-xl border border-stone-200 bg-white p-4"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={item.goat.media[0]?.url ?? ""}
                    alt={item.goat.name}
                    className="size-16 rounded-xl object-cover bg-stone-100"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-bold text-stone-900">
                        {item.goat.name} · {item.goat.breed}
                      </p>
                      <StatusPill status={item.status} />
                    </div>
                    <p className="text-sm text-stone-600">
                      {item.goat.weightKg} kg · ₹
                      {item.totalPrice.toLocaleString("en-IN")}
                    </p>
                    <p className="text-xs text-stone-500">
                      {item.views} views · {item.contactsCount} contacts
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/sell/goats/${item.id}/edit`}
                    className="inline-flex min-h-10 flex-1 items-center justify-center gap-1 rounded-lg border border-stone-200 text-sm font-semibold"
                  >
                    <Pencil className="size-3.5" /> Edit
                  </Link>
                  <Link
                    href={`/sell/goats/${item.id}/passport`}
                    className="inline-flex min-h-10 flex-1 items-center justify-center gap-1 rounded-lg border border-stone-200 text-sm font-semibold"
                  >
                    <FileBadge2 className="size-3.5" /> Passport
                  </Link>
                  {item.status === "expired" && (
                    <Button
                      size="sm"
                      onClick={() => handleRenew(item.id)}
                      className="min-h-10 rounded-lg normal-case tracking-normal"
                    >
                      Renew
                    </Button>
                  )}
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => setDeleteTarget(item)}
                    aria-label="Delete listing"
                    className="min-h-10 min-w-10 rounded-lg text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto rounded-xl border border-stone-200 bg-white md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase text-stone-500">
                <tr>
                  <th className="p-3.5">Goat</th>
                  <th className="p-3.5">Weight</th>
                  <th className="p-3.5">Price</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">Views / Contacts</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-stone-50/70">
                    <td className="p-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.goat.media[0]?.url ?? ""}
                          alt={item.goat.name}
                          className="size-11 rounded-lg object-cover bg-stone-100"
                        />
                        <div>
                          <p className="font-bold text-stone-900">
                            {item.goat.name}
                          </p>
                          <p className="text-xs text-stone-500">
                            {item.goat.breed}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3.5 font-medium">
                      {item.goat.weightKg} kg
                    </td>
                    <td className="p-3.5 font-bold text-primary">
                      ₹{item.totalPrice.toLocaleString("en-IN")}
                    </td>
                    <td className="p-3.5">
                      <StatusPill status={item.status} />
                    </td>
                    <td className="p-3.5 text-stone-600">
                      {item.views} / {item.contactsCount}
                    </td>
                    <td className="p-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/listings/${item.id}`}
                          aria-label="View public listing"
                          className="inline-flex size-9 items-center justify-center rounded-lg border border-stone-200 hover:bg-stone-100"
                        >
                          <Eye className="size-4" />
                        </Link>
                        <Link
                          href={`/sell/goats/${item.id}/edit`}
                          aria-label="Edit listing"
                          className="inline-flex size-9 items-center justify-center rounded-lg border border-stone-200 hover:bg-stone-100"
                        >
                          <Pencil className="size-4" />
                        </Link>
                        <Link
                          href={`/sell/goats/${item.id}/passport`}
                          aria-label="Passport preview"
                          className="inline-flex size-9 items-center justify-center rounded-lg border border-stone-200 hover:bg-stone-100"
                        >
                          <FileBadge2 className="size-4" />
                        </Link>
                        {item.status === "expired" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleRenew(item.id)}
                            className="h-9 gap-1 rounded-lg normal-case tracking-normal"
                          >
                            <RefreshCw className="size-3.5" />
                            Renew
                          </Button>
                        )}
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => setDeleteTarget(item)}
                          aria-label="Delete listing"
                          className="size-9 rounded-lg text-destructive hover:bg-red-50"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Delete Confirmation */}
      <Dialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <DialogContent className="rounded-2xl bg-white">
          <DialogHeader>
            <DialogTitle>Delete {deleteTarget?.goat.name}?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-stone-600">
            This will remove the listing permanently from your farm catalog.
          </p>
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              className="min-h-11 rounded-xl normal-case tracking-normal"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              className="min-h-11 rounded-xl normal-case tracking-normal"
            >
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
