import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ZoneCard } from "@/components/zones/ZoneCard";
import { isLocale } from "@/i18n/routing";
import { listZones, zoneEventCount } from "@/lib/catalog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("zonesTitle"), description: t("zonesDescription") };
}

export default async function ZonesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<React.ReactElement> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("zonesPage");
  const zones = listZones();

  return (
    <Container className="pb-20">
      <PageHero eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      <ul className="grid gap-4 md:grid-cols-2">
        {zones.map((zone) => (
          <li key={zone.slug}>
            <ZoneCard zone={zone} count={zoneEventCount(zone.slug)} />
          </li>
        ))}
      </ul>
    </Container>
  );
}
