"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { bookingSchema, type BookingValues } from "@/components/booking/schema";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { EventItem, TicketTier } from "@/data/types";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/routing";
import { vipPrice } from "@/lib/event-query";
import { formatDateTime, formatPrice } from "@/lib/format";
import { pick } from "@/lib/locale";
import { cn } from "@/lib/utils";

const stepKeys = ["tickets", "details", "summary", "done"] as const;

export function BookingWizard({
  events,
  initialEvent,
  initialQty,
  initialTier,
}: {
  events: readonly EventItem[];
  initialEvent: string;
  initialQty: number;
  initialTier: TicketTier;
}): React.ReactElement {
  const t = useTranslations("booking");
  const locale = useLocale() as Locale;
  const [step, setStep] = useState(0);
  const [reference, setReference] = useState("");
  const [copied, setCopied] = useState(false);
  const doneRef = useRef<HTMLHeadingElement>(null);

  const form = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema(locale)),
    defaultValues: {
      eventSlug: initialEvent,
      tier: initialTier,
      quantity: initialQty,
      fullName: "",
      email: "",
      phone: "",
      notes: "",
    },
    mode: "onTouched",
  });

  const values = form.watch();
  const event = events.find((item) => item.slug === values.eventSlug);
  const unit = !event ? 0 : values.tier === "vip" ? vipPrice(event.priceFrom) : event.priceFrom;
  const total = unit * values.quantity;

  async function goNext(): Promise<void> {
    const fields: Array<keyof BookingValues> =
      step === 0 ? ["eventSlug", "tier", "quantity"] : ["fullName", "email", "phone", "notes"];
    const valid = await form.trigger(fields);
    if (valid) setStep((current) => Math.min(current + 1, 2));
  }

  function onConfirm(data: BookingValues): void {
    if (!data.eventSlug) return;
    const code = `GH-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    setReference(code);
    setStep(3);
    window.setTimeout(() => doneRef.current?.focus(), 50);
  }

  async function copyReference(): Promise<void> {
    try {
      await navigator.clipboard.writeText(reference);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <Container className="pb-20">
      <PageHero eyebrow={t("eyebrow")} title={t("title")} />
      <ol className="mb-8 grid grid-cols-4 gap-2" aria-label={t("progress", { current: Math.min(step + 1, 4), total: 4 })}>
        {stepKeys.map((key, index) => (
          <li key={key} aria-current={index === step ? "step" : undefined}>
            <span className={cn("text-xs font-semibold sm:text-sm", index <= step ? "text-orange" : "text-muted")}>
              <span dir="ltr">{index + 1}</span>
              <span className="mt-1 block truncate">{t(`steps.${key}`)}</span>
            </span>
            <span className={cn("mt-2 block h-1 rounded-full", index <= step ? "bg-orange" : "bg-white/15")} />
          </li>
        ))}
      </ol>

      {step === 3 ? (
        <div className="rounded-3xl bg-navy p-6 ring-1 ring-white/10 sm:p-8" role="status">
          <h2 ref={doneRef} tabIndex={-1} className="text-3xl font-extrabold outline-none">
            {t("successTitle")}
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted">{t("successBody")}</p>
          <p className="mt-6 text-sm text-muted">{t("reference")}</p>
          <p className="mt-1 text-2xl font-bold tracking-[0.14em]" dir="ltr">
            {reference}
          </p>
          <button type="button" onClick={() => void copyReference()} className="mt-4 text-sm font-semibold text-orange">
            {copied ? t("copied") : t("copy")}
          </button>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/events" className="inline-flex h-11 items-center rounded-full bg-orange px-5 font-semibold text-white">
              {t("browse")}
            </Link>
            <button type="button" onClick={() => setStep(0)} className="inline-flex h-11 items-center rounded-full px-5 ring-1 ring-white/20">
              {t("again")}
            </button>
          </div>
        </div>
      ) : (
        <form
          className="rounded-3xl bg-navy p-6 ring-1 ring-white/10 sm:p-8"
          noValidate
          onSubmit={(submitEvent) => {
            submitEvent.preventDefault();
            if (step < 2) {
              void goNext();
              return;
            }
            void form.handleSubmit(onConfirm)();
          }}
        >
          {step === 0 ? (
            <div className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">{t("event")}</span>
                <select
                  className="h-12 w-full rounded-xl bg-navy-deep px-3 ring-1 ring-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
                  {...form.register("eventSlug")}
                >
                  <option value="">{t("chooseEvent")}</option>
                  {events.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {pick(locale, item.title)}
                    </option>
                  ))}
                </select>
                <FieldError message={form.formState.errors.eventSlug?.message} />
              </label>
              {event ? <p className="text-sm text-muted">{formatDateTime(event.startsAt, locale)}</p> : null}
              <fieldset>
                <legend className="text-sm font-semibold">{t("tier")}</legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {(["standard", "vip"] as const).map((tier) => (
                    <label key={tier} className="flex cursor-pointer gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                      <input type="radio" value={tier} className="mt-1 accent-orange" {...form.register("tier")} />
                      <span>
                        <span className="block font-semibold">{t(tier)}</span>
                        <span className="mt-1 block text-sm text-muted">{t(tier === "vip" ? "vipHint" : "standardHint")}</span>
                        {event ? (
                          <span className="mt-2 block text-sm" dir="ltr">
                            {formatPrice(tier === "vip" ? vipPrice(event.priceFrom) : event.priceFrom)}
                          </span>
                        ) : null}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div>
                <p className="text-sm font-semibold" id="booking-qty">
                  {t("quantity")}
                </p>
                <div className="mt-2 flex items-center gap-3">
                  <button type="button" className="h-11 w-11 rounded-full ring-1 ring-white/20" aria-label={t("decrease")} onClick={() => form.setValue("quantity", Math.max(1, values.quantity - 1))}>
                    −
                  </button>
                  <span className="min-w-8 text-center text-lg font-bold tabular-nums" dir="ltr" aria-labelledby="booking-qty">
                    {values.quantity}
                  </span>
                  <button type="button" className="h-11 w-11 rounded-full ring-1 ring-white/20" aria-label={t("increase")} onClick={() => form.setValue("quantity", Math.min(8, values.quantity + 1))}>
                    +
                  </button>
                </div>
                <input type="hidden" {...form.register("quantity", { valueAsNumber: true })} />
              </div>
            </div>
          ) : null}

          {step === 1 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t("name")} error={form.formState.errors.fullName?.message}>
                <Input autoComplete="name" {...form.register("fullName")} />
              </Field>
              <Field label={t("email")} error={form.formState.errors.email?.message}>
                <Input type="email" dir="ltr" autoComplete="email" {...form.register("email")} />
              </Field>
              <Field label={t("phone")} error={form.formState.errors.phone?.message}>
                <Input type="tel" dir="ltr" autoComplete="tel" {...form.register("phone")} />
              </Field>
              <Field label={t("notes")} error={form.formState.errors.notes?.message} className="sm:col-span-2">
                <Textarea {...form.register("notes")} placeholder={t("notesHint")} />
              </Field>
            </div>
          ) : null}

          {step === 2 && event ? (
            <div className="space-y-4">
              <SummaryRow label={t("event")} value={pick(locale, event.title)} />
              <SummaryRow label={t("tier")} value={t(values.tier)} />
              <SummaryRow label={t("quantity")} value={String(values.quantity)} ltr />
              <SummaryRow label={t("name")} value={values.fullName} />
              <SummaryRow label={t("email")} value={values.email} ltr />
              <SummaryRow label={t("phone")} value={values.phone} ltr />
              {values.notes ? <SummaryRow label={t("notes")} value={values.notes} /> : null}
              <p className="border-t border-white/10 pt-4 text-lg font-bold">
                {t("total")}{" "}
                <span dir="ltr" className="inline-block">
                  {formatPrice(total)}
                </span>
              </p>
            </div>
          ) : null}

          {step === 2 && !event ? <p role="alert">{t("missing")}</p> : null}

          <div className="mt-8 flex flex-wrap gap-3">
            {step > 0 ? (
              <button type="button" onClick={() => setStep((current) => current - 1)} className="inline-flex h-12 items-center rounded-full px-5 ring-1 ring-white/20">
                {t("back")}
              </button>
            ) : null}
            <button type="submit" className="inline-flex h-12 items-center rounded-full bg-orange px-6 font-semibold text-white hover:bg-orange-hover">
              {step === 2 ? t("confirm") : t("next")}
            </button>
          </div>
        </form>
      )}
    </Container>
  );
}

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}): React.ReactElement {
  return (
    <label className={className}>
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      {children}
      <FieldError message={error} />
    </label>
  );
}

function FieldError({ message }: { message?: string }): React.ReactElement | null {
  if (!message) return null;
  return (
    <span role="alert" className="mt-2 block text-sm text-orange">
      {message}
    </span>
  );
}

function SummaryRow({ label, value, ltr = false }: { label: string; value: string; ltr?: boolean }): React.ReactElement {
  return (
    <p className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
      <span className="text-sm text-muted">{label}</span>
      <span className="font-semibold" dir={ltr ? "ltr" : undefined}>
        {value}
      </span>
    </p>
  );
}
