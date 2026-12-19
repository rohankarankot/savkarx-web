import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ShieldCheck, Scale, FileBadge2, PhoneCall } from "lucide-react";
import { Link } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "How It Works",
};

export default async function HowItWorksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const items = [
    {
      icon: Scale,
      title: "Transparent per-kg pricing",
      desc: "Every listing shows both the total price and the calculated ₹/kg rate based on live weight.",
    },
    {
      icon: FileBadge2,
      title: "Digital Goat Passport",
      desc: "View vaccination records, deworming dates, weight history, and QR-verified farm details.",
    },
    {
      icon: ShieldCheck,
      title: "3-Tier Verification",
      desc: "Sellers progress from Google ✓ to Farm ✓ to Vet ✓✓ verified so buyers know who they are dealing with.",
    },
    {
      icon: PhoneCall,
      title: "Direct Call & WhatsApp",
      desc: "Zero commission. Call or message the farmer directly to inspect the goat and finalize pickup.",
    },
  ];

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-extrabold text-stone-900">
          How Savkar Works
        </h1>
        <p className="text-base text-stone-600">
          Simple, trustworthy goat trading for Indian farmers and buyers.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-xl border border-stone-200 bg-white p-5"
            >
              <div className="mb-3 flex size-11 items-center justify-center rounded-xl bg-green-100 text-primary">
                <Icon className="size-5" />
              </div>
              <h2 className="text-lg font-bold text-stone-900">{item.title}</h2>
              <p className="mt-1.5 text-base text-stone-600">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center gap-3">
        <Link
          href="/listings"
          className="inline-flex min-h-11 items-center rounded-xl bg-primary px-6 text-base font-semibold text-white"
        >
          Browse Goats
        </Link>
        <Link
          href="/sell"
          className="inline-flex min-h-11 items-center rounded-xl border border-stone-300 bg-white px-6 text-base font-semibold text-stone-900"
        >
          Sell a Goat
        </Link>
      </div>
    </main>
  );
}
