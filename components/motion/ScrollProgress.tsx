"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useLocale } from "next-intl";

export function ScrollProgress(): React.ReactElement {
  const reduce = useReducedMotion();
  const locale = useLocale();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.2 });

  // Always render the same node on server and client to avoid hydration shifts.
  return (
    <motion.div
      aria-hidden
      className={`fixed inset-x-0 top-0 z-50 h-1 bg-orange ${locale === "ar" ? "origin-right" : "origin-left"}`}
      style={{ scaleX: reduce ? 0 : scaleX, opacity: reduce ? 0 : 1 }}
    />
  );
}
