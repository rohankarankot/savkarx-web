"use client";

import { use, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Link, useRouter } from "@/lib/i18n";
import { getListingById, updateListingById } from "@/lib/mock/api";
import { BREEDS, DISTRICTS } from "@/lib/mock/data";
import type {
  BreedSlug,
  GoatGender,
  GoatMedia,
  Listing,
  ListingStatus,
} from "@/lib/mock/types";
import { MediaUploader } from "@/components/goat/media-uploader";
import { PriceCalculator } from "@/components/listing/price-calculator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

function EditListingForm({ listing }: { listing: Listing }) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [name, setName] = useState(listing.goat.name);
  const [breedSlug, setBreedSlug] = useState<BreedSlug>(listing.goat.breedSlug);
  const [gender, setGender] = useState<GoatGender>(listing.goat.gender);
  const [ageMonths, setAgeMonths] = useState(listing.goat.ageMonths);
  const [weightKg, setWeightKg] = useState(listing.goat.weightKg);
  const [description, setDescription] = useState(listing.goat.description);
  const [district, setDistrict] = useState(listing.district);
  const [status, setStatus] = useState<ListingStatus>(listing.status);
  const [media, setMedia] = useState<GoatMedia[]>(listing.goat.media);
  const [priceMode, setPriceMode] = useState<"perKg" | "total">("perKg");
  const [priceValue, setPriceValue] = useState(listing.pricePerKg);
  const [saving, setSaving] = useState(false);

  const selectedBreed =
    BREEDS.find((b) => b.slug === breedSlug) ?? BREEDS[0];
  const computedPerKg =
    priceMode === "perKg"
      ? priceValue
      : Math.round(priceValue / Math.max(1, weightKg));
  const computedTotal =
    priceMode === "total" ? priceValue : Math.round(priceValue * weightKg);

  async function handleSave() {
    setSaving(true);
    await updateListingById(listing.id, {
      district,
      status,
      pricePerKg: computedPerKg,
      totalPrice: computedTotal,
      goat: {
        ...listing.goat,
        name,
        breed: selectedBreed.name,
        breedSlug,
        gender,
        ageMonths,
        weightKg,
        description,
        media,
      },
    });
    setSaving(false);
    toast.success("Listing updated");
    queryClient.invalidateQueries({ queryKey: ["seller-listings"] });
    router.push("/sell/goats");
  }

  return (
    <div className="space-y-5 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
      <MediaUploader media={media} onChange={setMedia} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Goat Name</Label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="min-h-11 rounded-xl"
          />
        </div>
        <div className="space-y-1.5">
          <Label>Status</Label>
          <Select
            value={status}
            onValueChange={(v) => setStatus((v as ListingStatus) ?? "active")}
          >
            <SelectTrigger className="min-h-11 w-full rounded-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="reserved">Reserved</SelectItem>
              <SelectItem value="sold">Sold</SelectItem>
              <SelectItem value="expired">Expired</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Breed</Label>
          <Select
            value={breedSlug}
            onValueChange={(v) =>
              setBreedSlug((v as BreedSlug) ?? "osmanabadi")
            }
          >
            <SelectTrigger className="min-h-11 w-full rounded-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {BREEDS.map((b) => (
                <SelectItem key={b.slug} value={b.slug}>
                  {b.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label>Gender</Label>
          <RadioGroup
            value={gender}
            onValueChange={(v) => setGender((v as GoatGender) ?? "male")}
            className="flex min-h-11 items-center gap-6"
          >
            <label className="flex cursor-pointer items-center gap-2">
              <RadioGroupItem value="male" />
              <span>Male</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <RadioGroupItem value="female" />
              <span>Female</span>
            </label>
          </RadioGroup>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="space-y-1.5">
          <Label>Age (mo)</Label>
          <Input
            type="number"
            value={ageMonths}
            onChange={(e) => setAgeMonths(Number(e.target.value) || 0)}
            className="min-h-11 rounded-xl"
          />
        </div>
        <div className="space-y-1.5">
          <Label>Weight (kg)</Label>
          <Input
            type="number"
            value={weightKg}
            onChange={(e) => setWeightKg(Number(e.target.value) || 0)}
            className="min-h-11 rounded-xl"
          />
        </div>
        <div className="space-y-1.5">
          <Label>District</Label>
          <Select
            value={district}
            onValueChange={(v) => setDistrict(v ?? "Pune")}
          >
            <SelectTrigger className="min-h-11 w-full rounded-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {DISTRICTS.map((d) => (
                <SelectItem key={d} value={d}>
                  {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <PriceCalculator
        weightKg={weightKg}
        mode={priceMode}
        value={priceValue}
        onModeChange={(m) => {
          setPriceMode(m);
          setPriceValue(m === "perKg" ? computedPerKg : computedTotal);
        }}
        onValueChange={setPriceValue}
        districtAvgPerKg={selectedBreed.avgPricePerKg}
      />

      <div className="space-y-1.5">
        <Label>Description</Label>
        <Textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="rounded-xl"
        />
      </div>

      <Button
        type="button"
        disabled={saving}
        onClick={handleSave}
        className="min-h-12 w-full rounded-xl text-base font-bold normal-case tracking-normal"
      >
        {saving ? "Saving..." : "Save Changes"}
      </Button>
    </div>
  );
}

export default function EditGoatListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const { data: listing, isLoading } = useQuery({
    queryKey: ["listing-edit", id],
    queryFn: () => getListingById(id),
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

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-stone-900">
          Edit {listing.goat.name}
        </h1>
        <Link
          href="/sell/goats"
          className="text-sm font-semibold text-primary hover:underline"
        >
          ← Back
        </Link>
      </div>
      <EditListingForm listing={listing} />
    </div>
  );
}
