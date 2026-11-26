import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/Hero";
import { PulseMarquee } from "@/components/home/PulseMarquee";
import { StatsSection } from "@/components/home/StatsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { PillarsSection } from "@/components/home/PillarsSection";
import { EventTypesSection } from "@/components/home/EventTypesSection";
import { PartnersSection } from "@/components/home/PartnersSection";
import { EnquirySection } from "@/components/home/EnquirySection";
import { isLocale } from "@/i18n/routing";

export default async function ExplorePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<React.ReactElement> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <PulseMarquee />
      <StatsSection />
      <ServicesSection />
      <PillarsSection />
      <EventTypesSection />
      <PartnersSection />
      <EnquirySection />
    </>
  );
}
