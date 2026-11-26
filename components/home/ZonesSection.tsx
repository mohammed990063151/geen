import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ZoneCard } from "@/components/zones/ZoneCard";
import type { Zone } from "@/data/types";

export async function ZonesSection({
  zones,
  counts,
}: {
  zones: readonly Zone[];
  counts: Record<string, number>;
}): Promise<React.ReactElement> {
  const t = await getTranslations("zones");

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.16em] text-orange">{t("eyebrow")}</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold sm:text-5xl">{t("title")}</h2>
          <p className="mt-4 max-w-2xl text-muted">{t("subtitle")}</p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {zones.map((zone, index) => (
            <Reveal key={zone.slug} delay={Math.min(index * 0.05, 0.2)} className={index === 0 ? "md:col-span-2" : undefined}>
              <ZoneCard zone={zone} count={counts[zone.slug] ?? 0} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
