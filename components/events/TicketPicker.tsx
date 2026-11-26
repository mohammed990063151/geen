"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { formatPrice } from "@/lib/format";
import { vipPrice } from "@/lib/event-query";
import type { TicketTier } from "@/data/types";

export function TicketPicker({ slug, priceFrom }: { slug: string; priceFrom: number }): React.ReactElement {
  const t = useTranslations("booking");
  const events = useTranslations("events");
  const [tier, setTier] = useState<TicketTier>("standard");
  const [quantity, setQuantity] = useState(1);
  const unit = tier === "vip" ? vipPrice(priceFrom) : priceFrom;

  return (
    <form className="rounded-3xl bg-navy p-5 ring-1 ring-white/10" onSubmit={(event) => event.preventDefault()}>
      <h2 className="text-xl font-bold">{events("tickets")}</h2>
      <fieldset className="mt-4 space-y-2">
        <legend className="text-sm font-semibold text-muted">{t("tier")}</legend>
        {(["standard", "vip"] as const).map((item) => (
          <label key={item} className="flex cursor-pointer items-start gap-3 rounded-2xl bg-white/5 px-3 py-3 ring-1 ring-white/10 has-[:focus-visible]:ring-orange">
            <input
              type="radio"
              name="tier"
              value={item}
              checked={tier === item}
              onChange={() => setTier(item)}
              className="mt-1 accent-orange"
            />
            <span>
              <span className="block font-semibold">{t(item)}</span>
              <span className="block text-sm text-muted">{t(item === "vip" ? "vipHint" : "standardHint")}</span>
            </span>
          </label>
        ))}
      </fieldset>
      <div className="mt-4">
        <p className="text-sm font-semibold text-muted" id="qty-label">
          {t("quantity")}
        </p>
        <div className="mt-2 flex items-center gap-3">
          <button
            type="button"
            className="h-11 w-11 rounded-full ring-1 ring-white/20 hover:bg-white/10"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            aria-label={t("decrease")}
          >
            −
          </button>
          <span className="min-w-8 text-center text-lg font-bold tabular-nums" dir="ltr" aria-labelledby="qty-label">
            {quantity}
          </span>
          <button
            type="button"
            className="h-11 w-11 rounded-full ring-1 ring-white/20 hover:bg-white/10"
            onClick={() => setQuantity((value) => Math.min(8, value + 1))}
            aria-label={t("increase")}
          >
            +
          </button>
        </div>
      </div>
      <p className="mt-4 text-sm">
        {t("total")}{" "}
        <span dir="ltr" className="inline-block text-lg font-bold">
          {formatPrice(unit * quantity)}
        </span>
      </p>
      <Link
        href={`/book?event=${slug}&qty=${quantity}&tier=${tier}`}
        className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-full bg-orange font-semibold text-white transition-colors duration-300 hover:bg-orange-hover"
      >
        {t("title")}
      </Link>
    </form>
  );
}
