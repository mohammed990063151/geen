"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export function ServiceCard({
  title,
  body,
  image,
  imageAlt,
}: {
  title: string;
  body: string;
  image: string;
  imageAlt: string;
}): React.ReactElement {
  const reduce = useReducedMotion();

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group overflow-hidden rounded-3xl bg-navy ring-1 ring-white/10 transition-shadow duration-300 hover:shadow-[0_18px_50px_rgba(255,91,0,0.16)] hover:ring-orange/40"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-110"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/25 to-transparent transition duration-700 group-hover:translate-x-[120%]"
        />
      </div>
      <div className="p-5">
        <span className="inline-block h-3 w-3 rotate-45 bg-orange transition duration-500 group-hover:rotate-[135deg]" aria-hidden />
        <h3 className="mt-4 text-xl font-bold">{title}</h3>
        <p className="mt-2 leading-7 text-muted">{body}</p>
      </div>
    </motion.article>
  );
}
