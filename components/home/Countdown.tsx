"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useReducedMotion } from "framer-motion";

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function Countdown({ target }: { target: string }): React.ReactElement {
  const t = useTranslations("hero");
  const locale = useLocale();
  const reduce = useReducedMotion();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    if (reduce) return;
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [reduce]);

  const diff = Math.max(0, new Date(target).getTime() - (now ?? new Date(target).getTime()));
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const parts = [
    { label: t("days"), value: days },
    { label: t("hours"), value: hours },
    { label: t("minutes"), value: minutes },
    { label: t("seconds"), value: seconds },
  ];

  return (
    <div className="mt-8" aria-live="off">
      <p className="text-sm font-semibold text-silver">{t("next")}</p>
      <ol className="mt-3 flex flex-wrap gap-2" dir="ltr">
        {parts.map((part) => (
          <li key={part.label} className="min-w-[4.5rem] rounded-2xl bg-black/30 px-3 py-3 text-center ring-1 ring-white/15">
            <span className="block text-2xl font-extrabold tabular-nums sm:text-3xl">{now === null ? "--" : pad(part.value)}</span>
            <span className="mt-1 block text-[11px] text-muted" lang={locale}>
              {part.label}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
