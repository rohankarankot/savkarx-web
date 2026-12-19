import { getTranslations, setRequestLocale } from "next-intl/server";
import { ShieldCheck, MapPin, Users, Camera, FileCheck2, PhoneCall, ArrowRight } from "lucide-react";
import { Link } from "@/lib/i18n";
import { getBreeds, getFeaturedListings } from "@/lib/mock/api";
import { HeroSearch } from "@/components/shared/hero-search";
import { ListingGrid } from "@/components/listing/listing-grid";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("landing");

  const [featured, breeds] = await Promise.all([
    getFeaturedListings(),
    getBreeds(),
  ]);

  const steps = [
    {
      icon: Camera,
      title: "1. Browse verified goats",
      desc: "Filter by breed, live weight, per-kg rate, and Maharashtra district.",
    },
    {
      icon: FileCheck2,
      title: "2. Check Goat Passport",
      desc: "Inspect vaccination records, weight history, and farm verification tier.",
    },
    {
      icon: PhoneCall,
      title: "3. Call or WhatsApp directly",
      desc: "Connect directly with the farmer. Zero middlemen, fair transparent prices.",
    },
  ];

  return (
    <main className="flex flex-col">
      {/* Hero */}
      <section className="border-b border-stone-200 bg-gradient-to-b from-green-50/70 to-background px-4 py-10 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-6 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
            {t("heroTitle")}
          </h1>
          <p className="mx-auto max-w-2xl text-base text-stone-600 sm:text-lg">
            {t("heroSubtitle")}
          </p>
          <HeroSearch
            breedPlaceholder={t("breedPlaceholder")}
            districtPlaceholder={t("districtPlaceholder")}
            searchLabel={t("searchCta")}
          />
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-b border-stone-200 bg-white px-4 py-5 sm:px-6">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-6">
          <div className="flex items-center justify-center gap-2.5 text-sm font-semibold text-stone-800 sm:text-base">
            <ShieldCheck className="size-5 text-primary" />
            <span>{t("statsGoats")}</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 text-sm font-semibold text-stone-800 sm:text-base">
            <MapPin className="size-5 text-primary" />
            <span>{t("statsDistricts")}</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 text-sm font-semibold text-stone-800 sm:text-base">
            <Users className="size-5 text-primary" />
            <span>{t("statsFarmers")}</span>
          </div>
        </div>
      </section>

      {/* Popular Breeds horizontal scroll chips */}
      <section className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold text-stone-900 sm:text-xl">
            Popular Breeds
          </h2>
          <Link
            href="/breeds"
            className="text-sm font-semibold text-primary hover:underline"
          >
            All breeds →
          </Link>
        </div>
        <div className="flex gap-2.5 overflow-x-auto pb-2">
          {breeds.map((breed) => (
            <Link
              key={breed.slug}
              href={`/listings?breed=${breed.slug}`}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-stone-200 bg-white px-4 text-sm font-semibold text-stone-800 transition-colors hover:border-primary hover:bg-green-50"
            >
              <span>{breed.name}</span>
              <span className="text-xs font-normal text-stone-500">
                ₹{breed.avgPricePerKg}/kg
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Listings */}
      <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-stone-900 sm:text-2xl">
            Featured Verified Goats
          </h2>
          <Link
            href="/listings"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            View all <ArrowRight className="size-4" />
          </Link>
        </div>
        <ListingGrid listings={featured} />
      </section>

      {/* How It Works */}
      <section className="border-y border-stone-200 bg-white px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-center text-xl font-bold text-stone-900 sm:text-2xl">
            How Savkar Works
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="rounded-xl border border-stone-200 bg-stone-50 p-5"
                >
                  <div className="mb-3 flex size-11 items-center justify-center rounded-xl bg-green-100 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="text-base font-bold text-stone-900">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-stone-600">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Seller CTA Band */}
      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-primary px-6 py-8 text-center text-white sm:flex-row sm:px-10 sm:text-left">
          <div>
            <h2 className="text-xl font-bold sm:text-2xl">{t("ctaTitle")}</h2>
            <p className="mt-1 text-sm text-green-100 sm:text-base">
              Create a digital Goat Passport in 2 minutes and reach verified buyers across Maharashtra.
            </p>
          </div>
          <Link
            href="/sell"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 px-6 text-base font-bold text-stone-950 transition-colors hover:bg-amber-400"
          >
            {t("ctaButton")}
          </Link>
        </div>
      </section>
    </main>
  );
}
