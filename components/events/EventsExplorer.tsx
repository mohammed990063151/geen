"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { EventCard } from "@/components/events/EventCard";
import { categories, type EventFilters, type EventItem } from "@/data/types";
import { filterEvents } from "@/lib/event-query";
import { cn } from "@/lib/utils";

const emptyFilters: EventFilters = {
  q: "",
  category: "all",
  when: "all",
  price: "all",
  sort: "soon",
};

export function EventsExplorer({ events }: { events: readonly EventItem[] }): React.ReactElement {
  const t = useTranslations("events");
  const labels = useTranslations("categories");
  const locale = useLocale();
  const [filters, setFilters] = useState<EventFilters>(emptyFilters);
  const results = useMemo(() => filterEvents(events, filters, locale), [events, filters, locale]);
  const dirty = JSON.stringify(filters) !== JSON.stringify(emptyFilters);

  return (
    <Container className="pb-20">
      <PageHero eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      <form
        className="grid gap-3 rounded-3xl bg-navy p-4 ring-1 ring-white/10 md:grid-cols-2 xl:grid-cols-6"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="xl:col-span-2">
          <span className="mb-1 block text-xs font-semibold text-muted">{t("searchLabel")}</span>
          <input
            value={filters.q}
            onChange={(event) => setFilters((current) => ({ ...current, q: event.target.value }))}
            placeholder={t("search")}
            className="h-12 w-full rounded-xl bg-navy-deep px-4 text-paper ring-1 ring-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
          />
        </label>
        <Select
          label={t("category")}
          value={filters.category}
          onChange={(category) => setFilters((current) => ({ ...current, category: category as EventFilters["category"] }))}
        >
          <option value="all">{t("all")}</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {labels(category)}
            </option>
          ))}
        </Select>
        <Select
          label={t("when")}
          value={filters.when}
          onChange={(when) => setFilters((current) => ({ ...current, when: when as EventFilters["when"] }))}
        >
          <option value="all">{t("all")}</option>
          <option value="month">{t("month")}</option>
          <option value="30">{t("within30")}</option>
          <option value="later">{t("later")}</option>
        </Select>
        <Select
          label={t("price")}
          value={filters.price}
          onChange={(price) => setFilters((current) => ({ ...current, price: price as EventFilters["price"] }))}
        >
          <option value="all">{t("all")}</option>
          <option value="low">{t("low")}</option>
          <option value="mid">{t("mid")}</option>
          <option value="high">{t("high")}</option>
        </Select>
        <Select
          label={t("sort")}
          value={filters.sort}
          onChange={(sort) => setFilters((current) => ({ ...current, sort: sort as EventFilters["sort"] }))}
        >
          <option value="soon">{t("soon")}</option>
          <option value="price-asc">{t("priceAsc")}</option>
          <option value="price-desc">{t("priceDesc")}</option>
          <option value="title">{t("titleSort")}</option>
        </Select>
      </form>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-sm text-muted" aria-live="polite">
          {t("results", { count: results.length })}
        </p>
        {dirty ? (
          <button type="button" onClick={() => setFilters(emptyFilters)} className="text-sm font-semibold text-orange">
            {t("clear")}
          </button>
        ) : null}
      </div>
      {results.length === 0 ? (
        <p className="mt-10 rounded-3xl bg-navy px-6 py-10 text-center text-muted" role="status">
          {t("empty")}
        </p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((event) => (
            <li key={event.slug}>
              <EventCard event={event} />
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
}

function Select({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <label>
      <span className="mb-1 block text-xs font-semibold text-muted">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          "h-12 w-full rounded-xl bg-navy-deep px-3 text-paper ring-1 ring-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange",
        )}
      >
        {children}
      </select>
    </label>
  );
}
