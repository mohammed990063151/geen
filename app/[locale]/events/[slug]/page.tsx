import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { EventCard } from "@/components/events/EventCard";
import { TicketPicker } from "@/components/events/TicketPicker";
import { isLocale, type Locale } from "@/i18n/routing";
import { Link } from "@/i18n/routing";
import { getEventBySlug, getZoneBySlug, listEvents, similarEvents } from "@/lib/catalog";
import { formatDateTime, formatTime } from "@/lib/format";
import { pick } from "@/lib/locale";

export function generateStaticParams(): Array<{ slug: string }> {
  return listEvents().map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const event = getEventBySlug(slug);
  if (!event || !isLocale(locale)) return {};
  return {
    title: pick(locale, event.title),
    description: pick(locale, event.excerpt),
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<React.ReactElement> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const event = getEventBySlug(slug);
  if (!event) notFound();
  const zone = getZoneBySlug(event.zoneSlug);
  const related = similarEvents(event.slug);
  const t = await getTranslations("events");
  const categories = await getTranslations("categories");
  const lang = locale as Locale;

  return (
    <article>
      <div className="relative h-[58vh] min-h-80">
        <Image
          src={event.image}
          alt={pick(locale, event.imageAlt)}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/40 to-navy-deep/20" />
      </div>
      <Container className="relative z-10 -mt-24 pb-20">
        <Link href="/events" className="text-sm font-semibold text-orange">
          {t("back")}
        </Link>
        <p className="mt-4 text-sm font-semibold text-silver">{categories(event.category)}</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-extrabold sm:text-6xl">{pick(locale, event.title)}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{pick(locale, event.excerpt)}</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-bold">{t("about")}</h2>
              <p className="mt-3 leading-8 text-muted">{pick(locale, event.description)}</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold">{t("where")}</h2>
              <p className="mt-3 text-lg">{pick(locale, event.venue)}</p>
              <p className="text-muted">{pick(locale, event.city)}</p>
              {zone ? (
                <Link href={`/zones/${zone.slug}`} className="mt-2 inline-block font-semibold text-orange">
                  {t("zone")}: {pick(locale, zone.title)}
                </Link>
              ) : null}
            </section>
            <section>
              <h2 className="text-2xl font-bold">{t("schedule")}</h2>
              <ul className="mt-3 divide-y divide-white/10 rounded-3xl bg-navy ring-1 ring-white/10">
                {event.schedule.map((item) => (
                  <li key={item.at} className="flex items-center justify-between gap-4 px-5 py-4">
                    <span>{pick(locale, item.label)}</span>
                    <time dateTime={item.at} className="text-muted">
                      {formatTime(item.at, lang)}
                    </time>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted">{formatDateTime(event.startsAt, lang)}</p>
            </section>
          </div>
          <TicketPicker slug={event.slug} priceFrom={event.priceFrom} />
        </div>
        {related.length > 0 ? (
          <section className="mt-16">
            <h2 className="text-2xl font-bold">{t("similar")}</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <EventCard event={item} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </Container>
    </article>
  );
}
