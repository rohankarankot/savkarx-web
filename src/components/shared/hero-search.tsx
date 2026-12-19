"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useRouter } from "@/lib/i18n";
import { BREEDS, DISTRICTS } from "@/lib/mock/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

export function HeroSearch({
  breedPlaceholder,
  districtPlaceholder,
  searchLabel,
}: {
  breedPlaceholder: string;
  districtPlaceholder: string;
  searchLabel: string;
}) {
  const router = useRouter();
  const [sheetOpen, setSheetOpen] = useState(false);

  const [query, setQuery] = useState("");
  const [breed, setBreed] = useState<string>("all");
  const [district, setDistrict] = useState<string>("all");
  const [gender, setGender] = useState<string>("any");
  const [weightRange, setWeightRange] = useState<[number, number]>([5, 50]);
  const [priceRange, setPriceRange] = useState<[number, number]>([2000, 30000]);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [hasVideo, setHasVideo] = useState(false);

  const activeFilterCount =
    (query.trim() ? 1 : 0) +
    (breed !== "all" ? 1 : 0) +
    (district !== "all" ? 1 : 0) +
    (gender !== "any" ? 1 : 0) +
    (weightRange[0] !== 5 || weightRange[1] !== 50 ? 1 : 0) +
    (priceRange[0] !== 2000 || priceRange[1] !== 30000 ? 1 : 0) +
    (verifiedOnly ? 1 : 0) +
    (hasVideo ? 1 : 0);

  function navigateWithFilters() {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (breed && breed !== "all") params.set("breed", breed);
    if (district && district !== "all") params.set("district", district);
    if (gender !== "any") params.set("gender", gender);
    if (weightRange[0] !== 5) params.set("minWeight", String(weightRange[0]));
    if (weightRange[1] !== 50) params.set("maxWeight", String(weightRange[1]));
    if (priceRange[0] !== 2000) params.set("minPrice", String(priceRange[0]));
    if (priceRange[1] !== 30000) params.set("maxPrice", String(priceRange[1]));
    if (verifiedOnly) params.set("verified", "true");
    if (hasVideo) params.set("video", "true");

    const qs = params.toString();
    setSheetOpen(false);
    router.push(qs ? `/listings?${qs}` : "/listings");
  }

  function handleReset() {
    setQuery("");
    setBreed("all");
    setDistrict("all");
    setGender("any");
    setWeightRange([5, 50]);
    setPriceRange([2000, 30000]);
    setVerifiedOnly(false);
    setHasVideo(false);
  }

  return (
    <div className="flex justify-center">
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetTrigger
          render={
            <Button
              type="button"
              aria-label={searchLabel}
              className="min-h-12 gap-2.5 rounded-full bg-amber-500 px-6 text-base font-bold text-stone-950 shadow-sm hover:bg-amber-400"
            >
              <Search className="size-4 shrink-0" />
              <span>{searchLabel}</span>
              {activeFilterCount > 0 && (
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-stone-950 text-xs font-bold text-white">
                  {activeFilterCount}
                </span>
              )}
            </Button>
          }
        />

        <SheetContent
          side="bottom"
          className="mx-auto max-h-[88vh] max-w-2xl overflow-y-auto rounded-t-2xl bg-white p-6"
        >
          <SheetHeader className="mb-4 flex flex-row items-center justify-between text-left">
            <SheetTitle className="text-lg font-bold">
              {searchLabel}
            </SheetTitle>
            <button
              type="button"
              onClick={handleReset}
              className="text-sm font-semibold text-primary hover:underline"
            >
              Reset all
            </button>
          </SheetHeader>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigateWithFilters();
            }}
            className="space-y-5"
          >
            {/* Keyword Search */}
            <div className="space-y-1.5">
              <Label
                htmlFor="sheet-search"
                className="text-sm font-semibold text-stone-800"
              >
                Search
              </Label>
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-stone-400" />
                <Input
                  id="sheet-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Breed, goat name, district, or ID..."
                  className="min-h-11 rounded-xl bg-stone-50 pl-10"
                />
              </div>
            </div>

            {/* Breed & District */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label className="text-sm font-semibold text-stone-800">
                  {breedPlaceholder}
                </Label>
                <Select value={breed} onValueChange={(v) => setBreed(v ?? "all")}>
                  <SelectTrigger className="min-h-11 w-full rounded-xl bg-stone-50 text-base">
                    <SelectValue placeholder={breedPlaceholder} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Breeds</SelectItem>
                    {BREEDS.map((b) => (
                      <SelectItem key={b.slug} value={b.slug}>
                        {b.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-sm font-semibold text-stone-800">
                  {districtPlaceholder}
                </Label>
                <Select
                  value={district}
                  onValueChange={(v) => setDistrict(v ?? "all")}
                >
                  <SelectTrigger className="min-h-11 w-full rounded-xl bg-stone-50 text-base">
                    <SelectValue placeholder={districtPlaceholder} />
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
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <Label className="text-sm font-semibold text-stone-800">
                Gender
              </Label>
              <RadioGroup
                value={gender}
                onValueChange={(v) => setGender(String(v))}
                className="flex gap-5"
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
                <Label className="font-semibold text-stone-800">
                  Weight (kg)
                </Label>
                <span className="font-medium text-stone-600">
                  {weightRange[0]}–{weightRange[1]} kg
                </span>
              </div>
              <Slider
                min={5}
                max={50}
                step={1}
                value={weightRange}
                onValueChange={(vals) => {
                  const arr = Array.isArray(vals) ? vals : [vals];
                  if (arr.length >= 2) {
                    setWeightRange([arr[0], arr[1]]);
                  }
                }}
              />
            </div>

            {/* Price Range */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <Label className="font-semibold text-stone-800">
                  Price (₹)
                </Label>
                <span className="font-medium text-stone-600">
                  ₹{(priceRange[0] / 1000).toFixed(0)}k–₹
                  {(priceRange[1] / 1000).toFixed(0)}k
                </span>
              </div>
              <Slider
                min={2000}
                max={30000}
                step={500}
                value={priceRange}
                onValueChange={(vals) => {
                  const arr = Array.isArray(vals) ? vals : [vals];
                  if (arr.length >= 2) {
                    setPriceRange([arr[0], arr[1]]);
                  }
                }}
              />
            </div>

            {/* Toggles */}
            <div className="space-y-2">
              <label className="flex min-h-11 cursor-pointer items-center justify-between">
                <span className="text-sm font-semibold text-stone-800">
                  Verified farms only
                </span>
                <Switch
                  checked={verifiedOnly}
                  onCheckedChange={setVerifiedOnly}
                />
              </label>
              <label className="flex min-h-11 cursor-pointer items-center justify-between">
                <span className="text-sm font-semibold text-stone-800">
                  Has video
                </span>
                <Switch checked={hasVideo} onCheckedChange={setHasVideo} />
              </label>
            </div>

            <div className="space-y-2.5">
              <Button
                type="submit"
                className="min-h-12 w-full gap-2 rounded-xl bg-amber-500 text-base font-bold text-stone-950 hover:bg-amber-400"
              >
                <Search className="size-4" />
                <span>{searchLabel}</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setSheetOpen(false)}
                className="min-h-11 w-full rounded-xl text-base font-semibold"
              >
                Cancel
              </Button>
            </div>
          </form>
        </SheetContent>
      </Sheet>
    </div>
  );
}
