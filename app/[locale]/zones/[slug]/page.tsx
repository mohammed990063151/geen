import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { EventCard } from "@/components/events/EventCard";
import { isLocale } from "@/i18n/routing";
import { Link } from "@/i18n/routing";
import { eventsForZone, getZoneBySlug, listZones } from "@/lib/catalog";
import { pick } from "@/lib/locale";

export function generateStaticParams(): Array<{ slug: string }> {
  return listZones().map((zone) => ({ slug: zone.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const zone = getZoneBySlug(slug);
  if (!zone || !isLocale(locale)) return {};
  return { title: pick(locale, zone.title), description: pick(locale, zone.excerpt) };
}

export default async function ZoneDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<React.ReactElement> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const zone = getZoneBySlug(slug);
  if (!zone) notFound();
  const events = eventsForZone(slug);
  const t = await getTranslations("zonesPage");

  return (
    <article className="pb-20">
      <div className="relative h-[48vh] min-h-72">
        <Image src={zone.image} alt={pick(locale, zone.imageAlt)} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/45 to-transparent" />
      </div>
      <Container className="relative -mt-20">
        <Link href="/zones" className="text-sm font-semibold text-orange">
          {t("back")}
        </Link>
        <h1 className="mt-3 text-4xl font-extrabold sm:text-6xl">{pick(locale, zone.title)}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">{pick(locale, zone.description)}</p>
        <h2 className="mt-12 text-2xl font-bold">{t("events")}</h2>
        {events.length === 0 ? (
          <p className="mt-4 text-muted">{t("empty")}</p>
        ) : (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <li key={event.slug}>
                <EventCard event={event} />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </article>
  );
}
