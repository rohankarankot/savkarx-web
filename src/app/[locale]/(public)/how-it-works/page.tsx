import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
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
  const t = await getTranslations("howItWorks");

  const items = [
    {
      icon: Scale,
      title: t("item1Title"),
      desc: t("item1Desc"),
    },
    {
      icon: FileBadge2,
      title: t("item2Title"),
      desc: t("item2Desc"),
    },
    {
      icon: ShieldCheck,
      title: t("item3Title"),
      desc: t("item3Desc"),
    },
    {
      icon: PhoneCall,
      title: t("item4Title"),
      desc: t("item4Desc"),
    },
  ];

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-extrabold text-stone-900">
          {t("title")}
        </h1>
        <p className="text-base text-stone-600">{t("subtitle")}</p>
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
          {t("browseCta")}
        </Link>
        <Link
          href="/sell"
          className="inline-flex min-h-11 items-center rounded-xl border border-stone-300 bg-white px-6 text-base font-semibold text-stone-900"
        >
          {t("sellCta")}
        </Link>
      </div>
    </main>
  );
}
