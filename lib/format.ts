import type { Locale } from "@/i18n/routing";

/** Brand rule: Latin digits in every language. */
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-SA", {
    style: "currency",
    currency: "SAR",
    currencyDisplay: "narrowSymbol",
    numberingSystem: "latn",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateTime(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-SA-u-nu-latn" : "en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Riyadh",
    numberingSystem: "latn",
  }).format(new Date(iso));
}

export function eventCountLabel(count: number, locale: string): string {
  if (locale === "en") {
    return `${count} ${count === 1 ? "event" : "events"}`;
  }
  if (count === 1) return "فعالية واحدة";
  if (count === 2) return "فعاليتان";
  return `${count} فعاليات`;
}

export function formatTime(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-SA-u-nu-latn" : "en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Riyadh",
    numberingSystem: "latn",
  }).format(new Date(iso));
}
