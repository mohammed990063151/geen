import type { Category, EventFilters, EventItem, EventSort } from "@/data/types";

export function nextEvent(events: readonly EventItem[], now = Date.now()): EventItem | undefined {
  return [...events]
    .filter((event) => new Date(event.startsAt).getTime() >= now)
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime())[0];
}

export function vipPrice(priceFrom: number): number {
  return Math.round((priceFrom * 1.75) / 5) * 5;
}

function matchesWhen(startsAt: string, when: EventFilters["when"], now: number): boolean {
  if (when === "all") return true;
  const start = new Date(startsAt).getTime();
  const current = new Date(now);
  if (when === "month") {
    const date = new Date(startsAt);
    return date.getFullYear() === current.getFullYear() && date.getMonth() === current.getMonth();
  }
  const in30 = now + 30 * 24 * 60 * 60 * 1000;
  if (when === "30") return start >= now && start <= in30;
  return start > in30;
}

function matchesPrice(price: number, band: EventFilters["price"]): boolean {
  if (band === "all") return true;
  if (band === "low") return price < 200;
  if (band === "mid") return price >= 200 && price <= 500;
  return price > 500;
}

function soonRank(iso: string, now: number): number {
  const time = new Date(iso).getTime();
  if (time >= now) return time;
  return Number.MAX_SAFE_INTEGER / 2 + (now - time);
}

export function filterEvents(
  events: readonly EventItem[],
  filters: EventFilters,
  locale: string,
  now = Date.now(),
): EventItem[] {
  const query = filters.q.trim().toLowerCase();

  const matched = events.filter((event) => {
    if (filters.category !== "all" && event.category !== filters.category) return false;
    if (!matchesWhen(event.startsAt, filters.when, now)) return false;
    if (!matchesPrice(event.priceFrom, filters.price)) return false;
    if (!query) return true;
    const haystack = [event.title.ar, event.title.en, event.venue.ar, event.venue.en, event.excerpt.ar, event.excerpt.en]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });

  const sorted = [...matched];
  const titleOf = (event: EventItem) => (locale === "en" ? event.title.en : event.title.ar);

  const sorters: Record<EventSort, (a: EventItem, b: EventItem) => number> = {
    soon: (a, b) => soonRank(a.startsAt, now) - soonRank(b.startsAt, now),
    "price-asc": (a, b) => a.priceFrom - b.priceFrom,
    "price-desc": (a, b) => b.priceFrom - a.priceFrom,
    title: (a, b) => titleOf(a).localeCompare(titleOf(b), locale === "en" ? "en" : "ar"),
  };

  sorted.sort(sorters[filters.sort]);
  return sorted;
}

export function isCategory(value: string): value is Category {
  return value === "concerts" || value === "dining" || value === "sports" || value === "family";
}
