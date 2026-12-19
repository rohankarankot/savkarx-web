import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("landing");

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-6 px-4 py-16 text-center">
      <Badge variant="secondary" className="text-sm">
        Savkar Goat Farm — Phase 1
      </Badge>
      <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
        {t("heroTitle")}
      </h1>
      <p className="max-w-xl text-base text-muted-foreground">
        {t("heroSubtitle")}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button className="min-h-11 px-6">{t("searchCta")}</Button>
        <Button variant="outline" className="min-h-11 px-6">
          {t("ctaButton")}
        </Button>
      </div>
    </main>
  );
}
