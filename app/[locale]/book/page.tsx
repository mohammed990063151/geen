import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BookingWizard } from "@/components/booking/BookingWizard";
import type { TicketTier } from "@/data/types";
import { isLocale } from "@/i18n/routing";
import { getEventBySlug, listEvents } from "@/lib/catalog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("bookTitle"), description: t("bookDescription") };
}

export default async function BookPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ event?: string; qty?: string; tier?: string }>;
}): Promise<React.ReactElement> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const query = await searchParams;
  const requested = query.event ?? "";
  const event = requested ? getEventBySlug(requested) : undefined;
  const qty = Number(query.qty);
  const tier: TicketTier = query.tier === "vip" ? "vip" : "standard";

  return (
    <BookingWizard
      events={listEvents()}
      initialEvent={event?.slug ?? ""}
      initialQty={Number.isInteger(qty) && qty >= 1 && qty <= 8 ? qty : 1}
      initialTier={tier}
    />
  );
}
