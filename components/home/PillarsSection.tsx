import { getLocale, getTranslations } from "next-intl/server";
import { aboutCopy, pillars } from "@/data/site-content";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { pick } from "@/lib/locale";

export async function PillarsSection(): Promise<React.ReactElement> {
  const t = await getTranslations("pillars");
  const locale = await getLocale();

  return (
    <section id="about" className="scroll-mt-24 bg-navy py-16 sm:py-24">
      <Container>
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.16em] text-orange">{t("eyebrow")}</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">{t("title")}</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">{pick(locale, aboutCopy)}</p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title.en} delay={index * 0.06}>
              <article className="group h-full rounded-3xl bg-navy-deep p-6 ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:ring-orange/40">
                <span className="inline-block h-3 w-3 rotate-45 bg-orange transition duration-500 group-hover:rotate-[135deg]" aria-hidden />
                <h3 className="mt-4 text-xl font-bold">{pick(locale, pillar.title)}</h3>
                <p className="mt-3 leading-7 text-muted">{pick(locale, pillar.body)}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
