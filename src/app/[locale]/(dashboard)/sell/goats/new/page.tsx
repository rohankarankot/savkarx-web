"use client";

import { useState } from "react";
import { z } from "zod";
import { Mic, MapPin, Plus, Trash2, Check } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "@/lib/i18n";
import { createListing } from "@/lib/mock/api";
import { useMockAuth } from "@/lib/mock/auth";
import { BREEDS, DISTRICTS } from "@/lib/mock/data";
import type {
  BreedSlug,
  GoatGender,
  GoatMedia,
  HealthRecord,
  HealthRecordType,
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
import { cn } from "@/lib/utils";

const step2Schema = z.object({
  name: z.string().min(2, "Goat name is required"),
  breedSlug: z.string().min(1, "Select a breed"),
  ageMonths: z.number().min(1, "Enter age in months").max(120),
  weightKg: z.number().min(3, "Enter weight in kg").max(150),
});

const STEPS = ["Photos", "Basic Info", "Pricing", "Health & Location"];

export default function NewGoatListingPage() {
  const router = useRouter();
  const { user } = useMockAuth();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  // Step 1
  const [media, setMedia] = useState<GoatMedia[]>([
    {
      id: "default-1",
      type: "image",
      url: "https://images.unsplash.com/photo-1524024973431-2ad916746881?auto=format&fit=crop&w=800&q=80",
      isPrimary: true,
      caption: "Front profile",
    },
  ]);

  // Step 2
  const [name, setName] = useState("");
  const [breedSlug, setBreedSlug] = useState<BreedSlug>("osmanabadi");
  const [gender, setGender] = useState<GoatGender>("male");
  const [ageMonths, setAgeMonths] = useState(12);
  const [weightKg, setWeightKg] = useState(25);
  const [description, setDescription] = useState("");
  const [step2Error, setStep2Error] = useState<string | null>(null);

  // Step 3
  const [priceMode, setPriceMode] = useState<"perKg" | "total">("perKg");
  const [priceValue, setPriceValue] = useState(420);

  // Step 4
  const [district, setDistrict] = useState(user?.district ?? "Pune");
  const [healthNotes, setHealthNotes] = useState("");
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([
    {
      id: "hr-new-1",
      type: "vaccination",
      title: "PPR Vaccine",
      date: "2026-11-15",
      vetName: "Dr. S. Deshmukh",
    },
  ]);
  const [newRecTitle, setNewRecTitle] = useState("");
  const [newRecType, setNewRecType] = useState<HealthRecordType>("vaccination");
  const [newRecDate, setNewRecDate] = useState("2026-12-01");

  const selectedBreed =
    BREEDS.find((b) => b.slug === breedSlug) ?? BREEDS[0];

  const computedPerKg =
    priceMode === "perKg"
      ? priceValue
      : Math.round(priceValue / Math.max(1, weightKg));
  const computedTotal =
    priceMode === "total" ? priceValue : Math.round(priceValue * weightKg);

  function handleNext() {
    if (step === 0 && media.length === 0) {
      toast.error("Please add at least 1 photo");
      return;
    }
    if (step === 1) {
      const parsed = step2Schema.safeParse({
        name,
        breedSlug,
        ageMonths,
        weightKg,
      });
      if (!parsed.success) {
        setStep2Error(parsed.error.issues[0]?.message ?? "Check required fields");
        return;
      }
      setStep2Error(null);
    }
    if (step === 2 && computedTotal < 1000) {
      toast.error("Please enter a valid price");
      return;
    }
    setStep((s) => Math.min(3, s + 1));
  }

  function handleAddHealthRecord() {
    if (!newRecTitle.trim()) return;
    setHealthRecords((prev) => [
      ...prev,
      {
        id: `hr-${Date.now()}`,
        type: newRecType,
        title: newRecTitle.trim(),
        date: newRecDate,
      },
    ]);
    setNewRecTitle("");
  }

  async function handleSave(status: ListingStatus) {
    setSubmitting(true);
    await createListing({
      farmId: user?.farmId ?? "farm-1",
      sellerId: user?.id ?? "user-ramesh",
      district,
      state: "Maharashtra",
      distanceKm: 18,
      pricePerKg: computedPerKg,
      totalPrice: computedTotal,
      status,
      verificationTier: user?.verificationTier ?? "farm",
      isFeatured: false,
      goat: {
        id: `goat-${Date.now()}`,
        shortId: "",
        name: name || `${selectedBreed.name} Goat`,
        breed: selectedBreed.name,
        breedSlug,
        gender,
        ageMonths,
        weightKg,
        color: "Brown & White",
        hornType: "Horned",
        description:
          description.trim() ||
          `Healthy ${selectedBreed.name} ${gender} raised in ${district}.`,
        media,
        healthRecords,
        healthNotes: healthNotes.trim() || undefined,
        weightHistory: [
          { date: "2026-10-15", weightKg: Math.max(5, weightKg - 4) },
          { date: "2026-11-15", weightKg: Math.max(7, weightKg - 2) },
          { date: "2026-12-19", weightKg },
        ],
      },
    });
    setSubmitting(false);
    toast.success(
      status === "draft" ? "Saved as draft" : "Goat published live!"
    );
    router.push("/sell/goats");
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900 sm:text-3xl">
          List a New Goat
        </h1>
        <p className="text-base text-stone-600">
          Step {step + 1} of 4 — {STEPS[step]}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="grid grid-cols-4 gap-2">
        {STEPS.map((label, idx) => (
          <div key={label} className="space-y-1.5">
            <div
              className={cn(
                "h-2 rounded-full transition-colors",
                idx <= step ? "bg-primary" : "bg-stone-200"
              )}
            />
            <p
              className={cn(
                "truncate text-xs font-medium",
                idx === step ? "text-primary font-bold" : "text-stone-500"
              )}
            >
              {label}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
        {step === 0 && <MediaUploader media={media} onChange={setMedia} />}

        {step === 1 && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="goat-name">Goat Name / Tag *</Label>
              <Input
                id="goat-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Raja or Tag #14"
                className="min-h-11 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Breed *</Label>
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
                <Label>Gender *</Label>
                <RadioGroup
                  value={gender}
                  onValueChange={(v) =>
                    setGender((v as GoatGender) ?? "male")
                  }
                  className="flex min-h-11 items-center gap-6"
                >
                  <label className="flex cursor-pointer items-center gap-2 text-base">
                    <RadioGroupItem value="male" />
                    <span>Male</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 text-base">
                    <RadioGroupItem value="female" />
                    <span>Female</span>
                  </label>
                </RadioGroup>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="goat-age">Age (months) *</Label>
                <Input
                  id="goat-age"
                  type="number"
                  min={1}
                  value={ageMonths || ""}
                  onChange={(e) => setAgeMonths(Number(e.target.value) || 0)}
                  className="min-h-11 rounded-xl"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="goat-weight">Live Weight (kg) *</Label>
                <Input
                  id="goat-weight"
                  type="number"
                  min={3}
                  value={weightKg || ""}
                  onChange={(e) => setWeightKg(Number(e.target.value) || 0)}
                  className="min-h-11 rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="goat-desc">Description</Label>
                <button
                  type="button"
                  onClick={() => {
                    setDescription(
                      "Stall-fed healthy goat, active appetite, all vaccines up to date."
                    );
                    toast.info("Voice note transcribed (demo)");
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  <Mic className="size-3.5" />
                  Voice input (beta)
                </button>
              </div>
              <Textarea
                id="goat-desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Mention diet, temperament, or teeth count..."
                className="rounded-xl"
              />
            </div>

            {step2Error && (
              <p className="text-sm font-medium text-destructive">
                {step2Error}
              </p>
            )}
          </div>
        )}

        {step === 2 && (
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
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Location (District) *</Label>
                <button
                  type="button"
                  onClick={() => {
                    setDistrict("Pune");
                    toast.success("Location detected: Pune, MH");
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  <MapPin className="size-3.5" />
                  Use GPS (Pune, MH)
                </button>
              </div>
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

            <div className="space-y-2">
              <Label>Vaccination & Health Records</Label>
              <div className="space-y-2">
                {healthRecords.map((rec) => (
                  <div
                    key={rec.id}
                    className="flex items-center justify-between rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm"
                  >
                    <div>
                      <span className="font-semibold">{rec.title}</span>{" "}
                      <span className="text-xs text-stone-500">
                        ({rec.type} · {rec.date})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setHealthRecords((prev) =>
                          prev.filter((r) => r.id !== rec.id)
                        )
                      }
                      aria-label="Remove health record"
                      className="p-1.5 text-destructive hover:bg-red-50 rounded-md"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-4">
                <Select
                  value={newRecType}
                  onValueChange={(v) =>
                    setNewRecType((v as HealthRecordType) ?? "vaccination")
                  }
                >
                  <SelectTrigger className="min-h-11 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vaccination">Vaccine</SelectItem>
                    <SelectItem value="deworming">Deworming</SelectItem>
                    <SelectItem value="treatment">Treatment</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  value={newRecTitle}
                  onChange={(e) => setNewRecTitle(e.target.value)}
                  placeholder="e.g. ET Vaccine"
                  className="min-h-11 rounded-xl sm:col-span-2"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleAddHealthRecord}
                  className="min-h-11 gap-1 rounded-xl normal-case tracking-normal"
                >
                  <Plus className="size-4" />
                  Add
                </Button>
              </div>
              <input
                type="date"
                value={newRecDate}
                onChange={(e) => setNewRecDate(e.target.value)}
                className="min-h-10 rounded-xl border border-stone-200 px-3 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="health-notes">Health Notes (optional)</Label>
              <Textarea
                id="health-notes"
                rows={2}
                value={healthNotes}
                onChange={(e) => setHealthNotes(e.target.value)}
                placeholder="Any extra vet notes or feed details..."
                className="rounded-xl"
              />
            </div>
          </div>
        )}
      </div>

      {/* Navigation Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          disabled={step === 0 || submitting}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className="min-h-11 rounded-xl px-6 normal-case tracking-normal"
        >
          Back
        </Button>

        {step < 3 ? (
          <Button
            type="button"
            onClick={handleNext}
            className="min-h-11 rounded-xl px-8 text-base font-semibold normal-case tracking-normal"
          >
            Continue
          </Button>
        ) : (
          <div className="flex flex-wrap gap-2.5">
            <Button
              type="button"
              variant="outline"
              disabled={submitting}
              onClick={() => handleSave("draft")}
              className="min-h-11 rounded-xl px-5 normal-case tracking-normal"
            >
              Save as Draft
            </Button>
            <Button
              type="button"
              disabled={submitting}
              onClick={() => handleSave("active")}
              className="min-h-11 gap-2 rounded-xl bg-amber-500 px-6 text-base font-bold text-stone-950 normal-case tracking-normal hover:bg-amber-400"
            >
              <Check className="size-4" />
              {submitting ? "Publishing..." : "Publish Goat"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
