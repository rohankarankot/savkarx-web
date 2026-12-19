"use client";

import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { usePathname, useRouter } from "@/lib/i18n";
import { BREEDS, DISTRICTS } from "@/lib/mock/data";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";

function FilterControls() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const selectedBreeds = (searchParams.get("breed") ?? "")
    .split(",")
    .filter(Boolean);
  const gender = searchParams.get("gender") ?? "any";
  const minWeight = Number(searchParams.get("minWeight") ?? 5);
  const maxWeight = Number(searchParams.get("maxWeight") ?? 50);
  const minPrice = Number(searchParams.get("minPrice") ?? 2000);
  const maxPrice = Number(searchParams.get("maxPrice") ?? 30000);
  const district = searchParams.get("district") ?? "all";
  const verifiedOnly = searchParams.get("verified") === "true";
  const hasVideo = searchParams.get("video") === "true";

  function updateParams(updates: Record<string, string | null>) {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, val] of Object.entries(updates)) {
      if (val === null || val === "") {
        next.delete(key);
      } else {
        next.set(key, val);
      }
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function toggleBreed(slug: string) {
    const next = selectedBreeds.includes(slug)
      ? selectedBreeds.filter((b) => b !== slug)
      : [...selectedBreeds, slug];
    updateParams({ breed: next.length > 0 ? next.join(",") : null });
  }

  function clearAll() {
    router.replace(pathname, { scroll: false });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-stone-900">Filters</h2>
        <button
          type="button"
          onClick={clearAll}
          className="inline-flex min-h-9 items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          <X className="size-3.5" />
          Clear filters
        </button>
      </div>

      {/* District */}
      <div className="space-y-2">
        <Label className="text-sm font-semibold text-stone-800">District</Label>
        <Select
          value={district}
          onValueChange={(val) =>
            updateParams({ district: val === "all" ? null : val })
          }
        >
          <SelectTrigger className="min-h-11 w-full rounded-xl bg-white text-base">
            <SelectValue placeholder="All districts" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Districts</SelectItem>
            {DISTRICTS.map((d) => (
              <SelectItem key={d} value={d}>
                {d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Gender */}
      <div className="space-y-2">
        <Label className="text-sm font-semibold text-stone-800">Gender</Label>
        <RadioGroup
          value={gender}
          onValueChange={(val) =>
            updateParams({ gender: val === "any" ? null : String(val) })
          }
          className="flex gap-4"
        >
          {(["any", "male", "female"] as const).map((g) => (
            <label
              key={g}
              className="flex min-h-10 cursor-pointer items-center gap-2 text-sm capitalize"
            >
              <RadioGroupItem value={g} />
              <span>{g}</span>
            </label>
          ))}
        </RadioGroup>
      </div>

      {/* Weight Range */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <Label className="font-semibold text-stone-800">Weight (kg)</Label>
          <span className="font-medium text-stone-600">
            {minWeight}–{maxWeight} kg
          </span>
        </div>
        <Slider
          min={5}
          max={50}
          step={1}
          value={[minWeight, maxWeight]}
          onValueChange={(vals) => {
            const arr = Array.isArray(vals) ? vals : [vals];
            if (arr.length >= 2) {
              updateParams({
                minWeight: String(arr[0]),
                maxWeight: String(arr[1]),
              });
            }
          }}
        />
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <Label className="font-semibold text-stone-800">Price (₹)</Label>
          <span className="font-medium text-stone-600">
            ₹{(minPrice / 1000).toFixed(0)}k–₹{(maxPrice / 1000).toFixed(0)}k
          </span>
        </div>
        <Slider
          min={2000}
          max={30000}
          step={500}
          value={[minPrice, maxPrice]}
          onValueChange={(vals) => {
            const arr = Array.isArray(vals) ? vals : [vals];
            if (arr.length >= 2) {
              updateParams({
                minPrice: String(arr[0]),
                maxPrice: String(arr[1]),
              });
            }
          }}
        />
      </div>

      {/* Toggles */}
      <div className="space-y-3">
        <label className="flex min-h-11 cursor-pointer items-center justify-between">
          <span className="text-sm font-semibold text-stone-800">
            Verified farms only
          </span>
          <Switch
            checked={verifiedOnly}
            onCheckedChange={(checked) =>
              updateParams({ verified: checked ? "true" : null })
            }
          />
        </label>
        <label className="flex min-h-11 cursor-pointer items-center justify-between">
          <span className="text-sm font-semibold text-stone-800">
            Has video
          </span>
          <Switch
            checked={hasVideo}
            onCheckedChange={(checked) =>
              updateParams({ video: checked ? "true" : null })
            }
          />
        </label>
      </div>

      {/* Breeds */}
      <div className="space-y-2.5">
        <Label className="text-sm font-semibold text-stone-800">Breeds</Label>
        <div className="grid grid-cols-1 gap-1.5">
          {BREEDS.map((b) => (
            <label
              key={b.slug}
              className="flex min-h-10 cursor-pointer items-center gap-2.5 rounded-lg px-1 text-sm hover:bg-stone-50"
            >
              <Checkbox
                checked={selectedBreeds.includes(b.slug)}
                onCheckedChange={() => toggleBreed(b.slug)}
              />
              <span>{b.name}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ListingFilters() {
  return (
    <>
      {/* Mobile Bottom Sheet */}
      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="outline"
                className="min-h-11 gap-2 rounded-xl border-stone-200 bg-white px-4 text-sm font-semibold normal-case tracking-normal"
              >
                <SlidersHorizontal className="size-4" />
                Filters
              </Button>
            }
          />
          <SheetContent
            side="bottom"
            className="max-h-[85vh] overflow-y-auto rounded-t-2xl bg-white p-6"
          >
            <SheetHeader className="mb-4 text-left">
              <SheetTitle>Filter Goats</SheetTitle>
            </SheetHeader>
            <FilterControls />
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden w-72 shrink-0 rounded-xl border border-stone-200 bg-white p-5 lg:block">
        <FilterControls />
      </aside>
    </>
  );
}
