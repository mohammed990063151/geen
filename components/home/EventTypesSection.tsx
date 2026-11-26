"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { eventTypes } from "@/data/company";
import { Container } from "@/components/layout/Container";
import { pick } from "@/lib/locale";
import { cn } from "@/lib/utils";

export function EventTypesSection(): React.ReactElement {
  const t = useTranslations("works");
  const locale = useLocale();
  const reduce = useReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const [active, setActive] = useState(0);

  function focusCard(index: number): void {
    const card = scroller.current?.children[index] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", inline: "center", block: "nearest" });
    setActive(index);
  }

  function step(direction: 1 | -1): void {
    focusCard((active + direction + eventTypes.length) % eventTypes.length);
  }

  function syncActive(): void {
    const node = scroller.current;
    if (!node) return;
    const center = node.getBoundingClientRect().left + node.clientWidth / 2;
    let best = 0;
    let bestDistance = Number.POSITIVE_INFINITY;
    Array.from(node.children).forEach((child, index) => {
      const box = child.getBoundingClientRect();
      const distance = Math.abs(box.left + box.width / 2 - center);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });
    setActive(best);
  }

  return (
    <section id="works" className="scroll-mt-24 py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold tracking-[0.16em] text-orange">{t("eyebrow")}</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">{t("title")}</h2>
            <p className="mt-4 max-w-2xl leading-7 text-muted">{t("subtitle")}</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-white/20 transition hover:bg-white/10"
              aria-label={t("prev")}
            >
              <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-white/20 transition hover:bg-white/10"
              aria-label={t("next")}
            >
              <ChevronRight className="h-5 w-5 rtl:rotate-180" />
            </button>
          </div>
        </div>
        <div className="mt-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" role="toolbar" aria-label={t("eyebrow")}>
          {eventTypes.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={active === index}
              onClick={() => focusCard(index)}
              className={cn(
                "h-11 shrink-0 rounded-full px-4 text-sm font-semibold ring-1 transition duration-300",
                active === index ? "bg-orange text-white ring-orange" : "text-paper ring-white/20 hover:bg-white/10",
              )}
            >
              {pick(locale, item.title)}
            </button>
          ))}
        </div>
      </Container>
      <div
        ref={scroller}
        onScroll={syncActive}
        onPointerDown={(event) => {
          const node = scroller.current;
          if (!node || (event.pointerType === "mouse" && event.button !== 0)) return;
          drag.current = { x: event.clientX, left: node.scrollLeft };
          node.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const node = scroller.current;
          if (!node || !drag.current) return;
          node.scrollLeft = drag.current.left - (event.clientX - drag.current.x);
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        className="snap-rail mt-8 flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 active:cursor-grabbing sm:px-6"
      >
        {eventTypes.map((item, index) => (
          <article
            key={item.id}
            className={cn(
              "group relative h-[28rem] w-[min(82vw,24rem)] shrink-0 snap-center overflow-hidden rounded-3xl ring-1 transition duration-500",
              active === index ? "ring-orange" : "scale-[0.97] opacity-80 ring-white/10",
            )}
          >
            <Image
              src={item.image}
              alt={pick(locale, item.imageAlt)}
              fill
              sizes="24rem"
              draggable={false}
              className="object-cover transition duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-ink via-navy-ink/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 transition duration-500 group-hover:-translate-y-1">
              <h3 className="text-2xl font-extrabold">{pick(locale, item.title)}</h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-paper/90">{pick(locale, item.body)}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
