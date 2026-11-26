"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { EventItem } from "@/data/types";
import { Link } from "@/i18n/routing";
import { formatDateTime, formatPrice } from "@/lib/format";
import { pick } from "@/lib/locale";
import type { Locale } from "@/i18n/routing";

export function EventCard({ event }: { event: EventItem }): React.ReactElement {
  const locale = useLocale() as Locale;
  const t = useTranslations("events");
  const categories = useTranslations("categories");
  const title = pick(locale, event.title);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-navy ring-1 ring-white/10 transition-colors duration-300 hover:ring-orange/50">
      <Link href={`/events/${event.slug}`} className="relative block aspect-[16/10] overflow-hidden">
        <Image
          src={event.image}
          alt={pick(locale, event.imageAlt)}
          fill
          sizes="(max-width: 768px) 80vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute start-3 top-3 rounded-full bg-navy-deep/80 px-3 py-1 text-xs font-semibold text-paper backdrop-blur">
          {categories(event.category)}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs text-muted">
          <time dateTime={event.startsAt}>{formatDateTime(event.startsAt, locale)}</time>
        </p>
        <h3 className="mt-2 text-xl font-bold leading-snug">
          <Link href={`/events/${event.slug}`} className="hover:text-orange">
            {title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{pick(locale, event.excerpt)}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <p className="text-sm font-semibold">
            {t("from")} <span dir="ltr" className="inline-block">{formatPrice(event.priceFrom)}</span>
          </p>
          <Link href={`/events/${event.slug}`} className="text-sm font-semibold text-orange hover:text-orange-hover">
            {t("details")}
          </Link>
        </div>
      </div>
    </article>
  );
}
