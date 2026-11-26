"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/routing";

const diamonds = [
  { place: "start-[6%] top-[22%]", gem: "h-10 w-10 bg-silver/80" },
  { place: "start-[14%] top-[58%]", gem: "h-5 w-5 bg-orange" },
  { place: "end-[18%] top-[16%]", gem: "h-7 w-7 bg-silver/70" },
  { place: "end-[8%] bottom-[18%]", gem: "h-12 w-12 bg-orange/90" },
  { place: "start-[28%] bottom-[14%]", gem: "h-4 w-4 bg-silver" },
];

export function Hero(): React.ReactElement {
  const t = useTranslations("hero");
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const [motionReady, setMotionReady] = useState(false);
  useEffect(() => setMotionReady(true), []);
  // Defer reduced-motion branching until after mount so SSR markup matches hydration.
  const reduce = !motionReady || Boolean(reduceMotion);
  const arabic = locale !== "en";
  const tagline = arabic ? siteConfig.taglineAr : siteConfig.taglineEn;
  const words = t("headline").split(" ");
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 90]);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const glowOn = useMotionValue(0);

  function trackPointer(event: React.MouseEvent<HTMLElement>): void {
    if (reduce) return;
    const box = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - box.left);
    pointerY.set(event.clientY - box.top);
    normX.set((event.clientX - box.left) / box.width - 0.5);
    normY.set((event.clientY - box.top) / box.height - 0.5);
    glowOn.set(1);
  }

  return (
    <section
      className="relative isolate flex min-h-dvh items-end overflow-hidden"
      onMouseMove={trackPointer}
    >
      <motion.div className="absolute inset-[-8%]" style={{ y: imageY }}>
        <Image
          src="/gallery/stage-gold.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-media object-cover object-[center_30%]"
        />
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange/25 blur-3xl"
        style={{ left: pointerX, top: pointerY, opacity: reduce ? 0 : glowOn }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/45 to-navy-deep/20" />
      <div className="absolute inset-y-0 start-0 w-[72%] bg-gradient-to-r from-navy-deep/80 via-navy-deep/45 to-transparent rtl:bg-gradient-to-l" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-navy-deep to-transparent" />
      <motion.div
        aria-hidden
        className="brand-wedge pointer-events-none absolute end-[-8%] top-0 hidden h-full w-[42vw] bg-orange md:block"
        initial={reduce ? false : { x: arabic ? -80 : 80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      {diamonds.map((diamond, index) => (
        <Diamond
          key={diamond.place}
          place={diamond.place}
          gem={diamond.gem}
          factor={(index + 1) * 18}
          x={normX}
          y={normY}
          float={!reduce}
        />
      ))}
      <Container className="relative z-10 pb-16 pt-32 sm:pb-20">
        <motion.p
          className="text-sm font-semibold tracking-[0.16em] text-orange"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          {t("kicker")}
        </motion.p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight drop-shadow-[0_2px_16px_rgba(22,28,51,0.75)] sm:text-6xl lg:text-7xl">
          {words.map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              className="me-[0.28em] inline-block"
              initial={reduce ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 + index * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
          ))}
        </h1>
        <p className="mt-3 text-sm font-semibold tracking-[0.35em] text-orange sm:text-base">
          {siteConfig.experiences.toUpperCase()}
        </p>
        <p className="mt-6 max-w-xl text-lg leading-8 text-paper/90 sm:text-xl">{tagline}</p>
        <p className="mt-3 max-w-xl leading-7 text-silver">{t("lead")}</p>
        <motion.div
          className="mt-8 flex flex-wrap gap-3"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
        >
          <Link
            href="/contact"
            className="inline-flex h-12 items-center rounded-full bg-orange px-6 font-semibold text-white transition-colors duration-300 hover:bg-orange-hover"
          >
            {t("enquire")}
          </Link>
          <Link
            href={{ pathname: "/explore", hash: "services" }}
            className="inline-flex h-12 items-center rounded-full bg-white/10 px-6 font-semibold text-paper ring-1 ring-white/25 transition-colors duration-300 hover:bg-white/15"
          >
            {t("services")}
          </Link>
        </motion.div>
        <motion.div
          className="mt-10"
          animate={reduce ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Link
            href={{ pathname: "/explore", hash: "services" }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-silver"
          >
            {t("scroll")}
            <ChevronDown className="h-4 w-4" />
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}

function Diamond({
  place,
  gem,
  factor,
  x,
  y,
  float,
}: {
  place: string;
  gem: string;
  factor: number;
  x: MotionValue<number>;
  y: MotionValue<number>;
  float: boolean;
}): React.ReactElement {
  const shiftX = useTransform(x, (value) => value * factor);
  const shiftY = useTransform(y, (value) => value * factor);

  return (
    <motion.span aria-hidden className={`absolute ${place}`} style={{ x: shiftX, y: shiftY }}>
      <motion.span
        className={`block rotate-45 ${gem}`}
        animate={float ? { y: [0, -12, 0] } : undefined}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.span>
  );
}
