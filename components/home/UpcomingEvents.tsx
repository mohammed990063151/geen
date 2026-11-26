"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { EventCard } from "@/components/events/EventCard";
import { Link } from "@/i18n/routing";
import { categories, type Category, type EventItem } from "@/data/types";
import { cn } from "@/lib/utils";

export function UpcomingEvents({ events }: { events: readonly EventItem[] }): React.ReactElement {
  const t = useTranslations("upcoming");
  const labels = useTranslations("categories");
  const locale = useLocale();
  const reduce = useReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  const [category, setCategory] = useState<Category | "all">("all");

  const visible = useMemo(
    () => (category === "all" ? events : events.filter((event) => event.category === category)),
    [category, events],
  );

  function scroll(direction: 1 | -1): void {
    const node = scroller.current;
    if (!node) return;
    const amount = node.clientWidth * 0.8 * direction * (locale === "ar" ? -1 : 1);
    node.scrollBy({ left: amount, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <section className="bg-navy-ink py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-orange">{t("eyebrow")}</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">{t("title")}</h2>
          </div>
          <Link href="/events" className="text-sm font-semibold text-orange hover:text-orange-hover">
            {t("all")}
          </Link>
        </div>
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2" role="toolbar" aria-label={t("eyebrow")}>
          <FilterChip active={category === "all"} onClick={() => setCategory("all")}>
            {t("all")}
          </FilterChip>
          {categories.map((item) => (
            <FilterChip key={item} active={category === item} onClick={() => setCategory(item)}>
              {labels(item)}
            </FilterChip>
          ))}
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-white/20 hover:bg-white/10"
            aria-label={t("prev")}
          >
            <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-white/20 hover:bg-white/10"
            aria-label={t("next")}
          >
            <ChevronRight className="h-5 w-5 rtl:rotate-180" />
          </button>
        </div>
        {visible.length === 0 ? (
          <p className="mt-8 text-muted">{t("empty")}</p>
        ) : (
          <div
            ref={scroller}
            className="mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none]"
          >
            {visible.map((event) => (
              <div key={event.slug} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[32%]">
                <EventCard event={event} />
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "h-11 shrink-0 rounded-full px-4 text-sm font-semibold ring-1 transition-colors duration-300",
        active ? "bg-orange text-white ring-orange" : "bg-transparent text-paper ring-white/20 hover:bg-white/10",
      )}
    >
      {children}
    </button>
  );
}
