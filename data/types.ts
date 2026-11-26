export type Localized = {
  ar: string;
  en: string;
};

export const categories = ["concerts", "dining", "sports", "family"] as const;
export type Category = (typeof categories)[number];

export type ScheduleItem = {
  label: Localized;
  at: string;
};

export type EventItem = {
  slug: string;
  title: Localized;
  excerpt: Localized;
  description: Localized;
  category: Category;
  zoneSlug: string;
  venue: Localized;
  city: Localized;
  startsAt: string;
  endsAt: string;
  priceFrom: number;
  image: string;
  imageAlt: Localized;
  featured: boolean;
  schedule: ScheduleItem[];
};

export type Zone = {
  slug: string;
  title: Localized;
  excerpt: Localized;
  description: Localized;
  image: string;
  imageAlt: Localized;
};

export type Partner = {
  name: Localized;
  field: Localized;
};

export type FaqItem = {
  id: string;
  question: Localized;
  answer: Localized;
};

export type StatItem = {
  id: string;
  value: number;
  label: Localized;
};

export type Pillar = {
  title: Localized;
  body: Localized;
};

export type PriceBand = "all" | "low" | "mid" | "high";
export type WhenFilter = "all" | "month" | "30" | "later";
export type EventSort = "soon" | "price-asc" | "price-desc" | "title";

export type EventFilters = {
  q: string;
  category: Category | "all";
  when: WhenFilter;
  price: PriceBand;
  sort: EventSort;
};

export const ticketTiers = ["standard", "vip"] as const;
export type TicketTier = (typeof ticketTiers)[number];
