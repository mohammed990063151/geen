import { getLocale, getTranslations } from "next-intl/server";
import { partners } from "@/data/site-content";
import { Container } from "@/components/layout/Container";
import { pick } from "@/lib/locale";

export async function PartnersSection(): Promise<React.ReactElement> {
  const t = await getTranslations("partners");
  const locale = await getLocale();

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <p className="text-sm font-semibold tracking-[0.16em] text-orange">{t("eyebrow")}</p>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">{t("title")}</h2>
        <p className="mt-4 max-w-2xl text-muted">{t("subtitle")}</p>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {partners.map((partner) => (
            <li key={partner.name.en} className="rounded-3xl bg-navy px-4 py-6 text-center ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:ring-orange/40">
              <p className="text-2xl font-extrabold">{pick(locale, partner.name)}</p>
              <p className="mt-2 text-xs tracking-[0.16em] text-muted">{pick(locale, partner.field)}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
