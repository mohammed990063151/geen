import { getLocale, getTranslations } from "next-intl/server";
import type { EventItem } from "@/data/types";
import { pick } from "@/lib/locale";

export async function EventMarquee({ events }: { events: readonly EventItem[] }): Promise<React.ReactElement> {
  const t = await getTranslations("marquee");
  const locale = await getLocale();
  const items = events.map((event) => pick(locale, event.title));

  return (
    <section aria-label={t("label")} className="border-y border-white/10 bg-navy py-4">
      <div className="overflow-hidden" dir="ltr">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {items.map((title) => (
                <li key={`${copy}-${title}`} className="flex items-center px-6 text-sm font-semibold sm:text-base">
                  <span className="me-6 inline-block h-2.5 w-2.5 rotate-45 bg-orange" aria-hidden />
                  <span dir={locale === "ar" ? "rtl" : "ltr"}>{title}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
