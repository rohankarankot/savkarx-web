"use client";

import { useState } from "react";
import { CheckCircle2, Clock, Lock, Upload } from "lucide-react";
import { toast } from "sonner";
import { useMockAuth } from "@/lib/mock/auth";
import { VerificationBadge } from "@/components/goat/verification-badge";
import { Button } from "@/components/ui/button";

export default function SellerVerificationPage() {
  const { user } = useMockAuth();
  const [uploadedDoc, setUploadedDoc] = useState<string | null>(null);

  const tiers = [
    {
      name: "Tier 1: Google Verified",
      status: "Done ✓",
      icon: CheckCircle2,
      iconColor: "text-green-700",
      unlocks: "Publish goat listings and receive buyer calls & WhatsApp.",
    },
    {
      name: "Tier 2: Farm Verified",
      status: "Pending review",
      icon: Clock,
      iconColor: "text-amber-600",
      unlocks: "Green Farm ✓ badge, higher search rank, and 2× buyer trust.",
    },
    {
      name: "Tier 3: Vet Verified",
      status: "Locked",
      icon: Lock,
      iconColor: "text-stone-400",
      unlocks:
        "Gold Vet ✓✓ badge, certified Goat Passports, and featured homepage slot.",
    },
  ];

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900 sm:text-3xl">
          Farm Verification
        </h1>
        <p className="text-base text-stone-600">
          Higher verification tiers boost buyer confidence and inquiries.
        </p>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-stone-200 bg-white p-4">
        <span className="font-bold text-stone-900">Your current tier</span>
        <VerificationBadge
          tier={user?.verificationTier ?? "google"}
          size="md"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {tiers.map((tier) => {
          const Icon = tier.icon;
          return (
            <div
              key={tier.name}
              className="flex flex-col justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Icon className={`size-6 ${tier.iconColor}`} />
                  <span className="text-xs font-semibold text-stone-500">
                    {tier.status}
                  </span>
                </div>
                <h2 className="text-base font-bold text-stone-900">
                  {tier.name}
                </h2>
                <p className="text-sm text-stone-600">{tier.unlocks}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="space-y-3 rounded-2xl border-2 border-dashed border-stone-300 bg-white p-6 text-center">
        <Upload className="mx-auto size-8 text-primary" />
        <p className="text-base font-bold text-stone-900">
          Upload Farm Verification Documents
        </p>
        <p className="text-sm text-stone-600">
          Upload your 7/12 extract, farm shed photo, or veterinary health
          certificate.
        </p>
        <label className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-white hover:bg-primary/90">
          <span>Select document</span>
          <input
            type="file"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                setUploadedDoc(file.name);
                toast.success("Document uploaded for Farm ✓ review (mock)");
              }
            }}
          />
        </label>
        {uploadedDoc && (
          <p className="text-sm font-semibold text-green-700">
            Uploaded: {uploadedDoc}
          </p>
        )}
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            toast.success("Verification request submitted! We'll review in 24h.")
          }
          className="ml-2 min-h-11 rounded-xl normal-case tracking-normal"
        >
          Submit for Review
        </Button>
      </div>
    </div>
  );
}
