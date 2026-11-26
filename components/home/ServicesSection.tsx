import { getLocale, getTranslations } from "next-intl/server";
import { services } from "@/data/company";
import { ServiceCard } from "@/components/home/ServiceCard";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { pick } from "@/lib/locale";

export async function ServicesSection(): Promise<React.ReactElement> {
  const t = await getTranslations("services");
  const locale = await getLocale();

  return (
    <section id="services" className="scroll-mt-24 py-16 sm:py-24">
      <Container>
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.16em] text-orange">{t("eyebrow")}</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">{t("title")}</h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.05}>
              <ServiceCard
                title={pick(locale, service.title)}
                body={pick(locale, service.body)}
                image={service.image}
                imageAlt={pick(locale, service.imageAlt)}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
