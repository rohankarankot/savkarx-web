"use client";

import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { useRouter } from "@/lib/i18n";
import { BREEDS, DISTRICTS } from "@/lib/mock/data";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
  const [breed, setBreed] = useState<string>("all");
  const [district, setDistrict] = useState<string>("all");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (breed && breed !== "all") params.set("breed", breed);
    if (district && district !== "all") params.set("district", district);
    const qs = params.toString();
    router.push(qs ? `/listings?${qs}` : "/listings");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-2xl flex-col gap-2.5 rounded-2xl border border-stone-200 bg-white p-2.5 shadow-sm sm:flex-row sm:items-center"
    >
      <Select value={breed} onValueChange={(v) => setBreed(v ?? "all")}>
        <SelectTrigger
          aria-label={breedPlaceholder}
          className="min-h-11 w-full rounded-xl border-stone-200 bg-stone-50 text-base sm:flex-1"
        >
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

      <Select value={district} onValueChange={(v) => setDistrict(v ?? "all")}>
        <SelectTrigger
          aria-label={districtPlaceholder}
          className="min-h-11 w-full rounded-xl border-stone-200 bg-stone-50 text-base sm:flex-1"
        >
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

      <Button
        type="submit"
        className="min-h-11 w-full gap-2 rounded-xl bg-amber-500 px-6 text-base font-semibold text-stone-950 normal-case tracking-normal hover:bg-amber-400 sm:w-auto"
      >
        <Search className="size-4" />
        <span>{searchLabel}</span>
      </Button>
    </form>
  );
}
