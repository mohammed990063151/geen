"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Locale } from "@/i18n/routing";

function contactSchema(locale: Locale) {
  const ar = locale !== "en";
  return z.object({
    name: z.string().trim().min(2, ar ? "اكتب اسمك." : "Enter your name."),
    email: z.string().trim().email(ar ? "البريد غير صالح." : "That email is not valid."),
    phone: z
      .string()
      .trim()
      .regex(/^[0-9+\s()-]{8,20}$/, ar ? "رقم الجوال غير مكتمل." : "The mobile number looks incomplete."),
    topic: z.enum(["tickets", "zones", "partners", "other"]),
    message: z.string().trim().min(10, ar ? "اكتب رسالة أوضح، بعشر أحرف على الأقل." : "Write a clearer message, at least ten characters."),
  });
}

type ContactValues = z.infer<ReturnType<typeof contactSchema>>;

export function ContactForm(): React.ReactElement {
  const t = useTranslations("contact");
  const locale = useLocale() as Locale;
  const [sent, setSent] = useState(false);
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema(locale)),
    defaultValues: { name: "", email: "", phone: "", topic: "tickets", message: "" },
  });

  if (sent) {
    return (
      <p className="rounded-3xl bg-navy p-6 leading-7 ring-1 ring-white/10" role="status">
        {t("success")}
      </p>
    );
  }

  return (
    <form
      className="grid gap-4 rounded-3xl bg-navy p-6 ring-1 ring-white/10"
      noValidate
      onSubmit={form.handleSubmit(() => setSent(true))}
    >
      <Field label={t("name")} error={form.formState.errors.name?.message}>
        <Input autoComplete="name" {...form.register("name")} />
      </Field>
      <Field label={t("email")} error={form.formState.errors.email?.message}>
        <Input type="email" dir="ltr" autoComplete="email" {...form.register("email")} />
      </Field>
      <Field label={t("phone")} error={form.formState.errors.phone?.message}>
        <Input type="tel" dir="ltr" autoComplete="tel" {...form.register("phone")} />
      </Field>
      <label>
        <span className="mb-2 block text-sm font-semibold">{t("topic")}</span>
        <select
          className="h-12 w-full rounded-xl bg-navy-deep px-3 ring-1 ring-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
          {...form.register("topic")}
        >
          <option value="tickets">{t("topics.tickets")}</option>
          <option value="zones">{t("topics.zones")}</option>
          <option value="partners">{t("topics.partners")}</option>
          <option value="other">{t("topics.other")}</option>
        </select>
      </label>
      <Field label={t("message")} error={form.formState.errors.message?.message}>
        <Textarea {...form.register("message")} />
      </Field>
      <button type="submit" className="h-12 rounded-full bg-orange font-semibold text-white hover:bg-orange-hover">
        {t("submit")}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <label>
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      {children}
      {error ? (
        <span role="alert" className="mt-2 block text-sm text-orange">
          {error}
        </span>
      ) : null}
    </label>
  );
}
