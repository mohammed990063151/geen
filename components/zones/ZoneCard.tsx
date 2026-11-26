"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import type { Zone } from "@/data/types";
import { Link } from "@/i18n/routing";
import { eventCountLabel } from "@/lib/format";
import { pick } from "@/lib/locale";

export function ZoneCard({ zone, count }: { zone: Zone; count: number }): React.ReactElement {
  const locale = useLocale();
  const title = pick(locale, zone.title);

  return (
    <Link
      href={`/zones/${zone.slug}`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[16/11] focus-visible:outline focus-visible:outline-offset-4"
    >
      <Image
        src={zone.image}
        alt={pick(locale, zone.imageAlt)}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/35 to-transparent transition-opacity duration-500 group-hover:via-navy-deep/55" />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <p className="text-xs font-semibold text-orange">{eventCountLabel(count, locale)}</p>
        <h3 className="mt-1 text-2xl font-extrabold sm:text-3xl">{title}</h3>
        <p className="mt-2 max-w-md text-sm leading-6 text-paper/85">{pick(locale, zone.excerpt)}</p>
      </div>
    </Link>
  );
}
