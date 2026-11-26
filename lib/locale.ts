import type { Localized } from "@/data/types";

export function pick(locale: string, value: Localized): string {
  return locale === "en" ? value.en : value.ar;
}
