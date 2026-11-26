import { getRequestConfig } from "next-intl/server";
import { isLocale, routing } from "./routing";

const catalogs = {
  ar: () => import("../messages/ar.json"),
  en: () => import("../messages/en.json"),
} as const;

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = requested && isLocale(requested) ? requested : routing.defaultLocale;

  return {
    locale,
    messages: (await catalogs[locale]()).default,
  };
});
