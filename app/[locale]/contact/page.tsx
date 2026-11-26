import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/contact/ContactForm";
import { FaqList } from "@/components/contact/FaqList";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { siteConfig } from "@/config/site";
import { isLocale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("contactTitle"), description: t("contactDescription") };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<React.ReactElement> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  return (
    <Container className="pb-20">
      <PageHero eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <p className="mb-4 text-sm text-muted">
            <a className="hover:text-paper" href={siteConfig.phoneHref} dir="ltr">
              {siteConfig.phone}
            </a>
            <span className="px-2" aria-hidden>
              ·
            </span>
            <a className="hover:text-paper" href={`mailto:${siteConfig.email}`} dir="ltr">
              {siteConfig.email}
            </a>
          </p>
          <ContactForm />
        </div>
        <section>
          <h2 className="mb-4 text-2xl font-bold">{t("faq")}</h2>
          <FaqList />
        </section>
      </div>
    </Container>
  );
}
