"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useReducedMotion } from "framer-motion";
import { stats } from "@/data/site-content";
import { Container } from "@/components/layout/Container";
import { pick } from "@/lib/locale";

function useCount(target: number, active: boolean, reduce: boolean): number {
  const [value, setValue] = useState(reduce ? target : 0);

  useEffect(() => {
    if (!active) return;
    if (reduce) {
      setValue(target);
      return;
    }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 500);
      const eased = 1 - (1 - progress) ** 3;
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, reduce, target]);

  return value;
}

function Stat({ value, label, active }: { value: number; label: string; active: boolean }): React.ReactElement {
  const reduce = useReducedMotion() ?? false;
  const current = useCount(value, active, reduce);
  return (
    <div className="rounded-3xl bg-white/5 px-4 py-6 text-center ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:bg-white/10 hover:ring-orange/40">
      <p className="text-4xl font-extrabold tabular-nums text-orange sm:text-5xl" dir="ltr">
        +{current}
      </p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  );
}

export function StatsSection(): React.ReactElement {
  const t = useTranslations("stats");
  const locale = useLocale();
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setActive(true);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-navy py-16 sm:py-24" aria-label={t("eyebrow")}>
      <Container>
        <p className="text-sm font-semibold tracking-[0.16em] text-orange">{t("eyebrow")}</p>
        <div className="mt-8 grid grid-cols-3 gap-3">
          {stats.map((stat) => (
            <Stat key={stat.id} value={stat.value} label={pick(locale, stat.label)} active={active} />
          ))}
        </div>
      </Container>
    </section>
  );
}
