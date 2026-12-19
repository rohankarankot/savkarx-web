import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/lib/i18n";
import { getBreeds } from "@/lib/mock/api";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Goat Breeds in India",
  description:
    "Explore popular Indian goat breeds including Osmanabadi, Beetal, Sirohi, Boer, Jamunapari, and Sangamneri.",
};

export default async function BreedsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const breeds = await getBreeds();

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 space-y-1.5">
        <h1 className="text-2xl font-extrabold text-stone-900 sm:text-3xl">
          Indian Goat Breeds
        </h1>
        <p className="text-base text-stone-600">
          Tap any breed to browse verified goats available for sale.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {breeds.map((breed) => (
          <Link
            key={breed.slug}
            href={`/listings?breed=${breed.slug}`}
            className="group overflow-hidden rounded-xl border border-stone-200 bg-white transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-stone-100">
              <img
                src={breed.image}
                alt={breed.name}
                className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="space-y-2 p-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-stone-900">
                  {breed.name}
                </h2>
                <Badge variant="secondary">{breed.originState}</Badge>
              </div>
              <p className="text-sm text-stone-600">{breed.description}</p>
              <div className="flex items-center justify-between border-t border-stone-100 pt-2.5 text-sm font-semibold">
                <span className="text-stone-700">
                  Avg: {breed.avgWeightRange}
                </span>
                <span className="text-primary">
                  ~₹{breed.avgPricePerKg}/kg
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
