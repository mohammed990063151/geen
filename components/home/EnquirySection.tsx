"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Container } from "@/components/layout/Container";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const roles = ["client", "supplier", "employment"] as const;

function enquirySchema(locale: Locale) {
  const ar = locale !== "en";
  return z.object({
    role: z.enum(roles),
    name: z.string().trim().min(2, ar ? "اكتب اسمك." : "Enter your name."),
    email: z.string().trim().email(ar ? "البريد غير صالح." : "That email is not valid."),
    phone: z
      .string()
      .trim()
      .regex(/^[0-9+\s()-]{8,20}$/, ar ? "رقم الجوال غير مكتمل." : "The mobile number looks incomplete."),
    message: z.string().trim().min(10, ar ? "اكتب رسالة أوضح، بعشر أحرف على الأقل." : "Write a clearer message, at least ten characters."),
  });
}

type EnquiryValues = z.infer<ReturnType<typeof enquirySchema>>;

export function EnquirySection(): React.ReactElement {
  const t = useTranslations("enquiry");
  const locale = useLocale() as Locale;
  const reduce = useReducedMotion();
  const [sent, setSent] = useState(false);
  const form = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema(locale)),
    defaultValues: { role: "client", name: "", email: "", phone: "", message: "" },
  });
  const role = form.watch("role");

  return (
    <section id="enquiry" className="scroll-mt-24 bg-navy-ink py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold tracking-[0.16em] text-orange">{t("eyebrow")}</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">{t("title")}</h2>
          <p className="mt-4 max-w-md leading-7 text-muted">{t("subtitle")}</p>
        </div>
        {sent ? (
          <p className="rounded-3xl bg-navy p-6 leading-7 ring-1 ring-white/10" role="status">
            {t("success")}
          </p>
        ) : (
          <form
            className="grid gap-4 rounded-3xl bg-navy p-6 ring-1 ring-white/10"
            noValidate
            onSubmit={form.handleSubmit(() => setSent(true))}
          >
            <div className="grid grid-cols-3 gap-2" role="group" aria-label={t("role")}>
              {roles.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={role === item}
                  onClick={() => form.setValue("role", item)}
                  className={cn(
                    "relative h-11 rounded-full text-sm font-semibold ring-1 ring-white/15",
                    role === item ? "text-white ring-orange" : "text-paper hover:bg-white/10",
                  )}
                >
                  {role === item && !reduce ? (
                    <motion.span
                      layoutId="enquiry-role"
                      className="absolute inset-0 rounded-full bg-orange"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                  {role === item && reduce ? <span className="absolute inset-0 rounded-full bg-orange" /> : null}
                  <span className="relative">{t(`roles.${item}`)}</span>
                </button>
              ))}
            </div>
            <input type="hidden" {...form.register("role")} />
            <label>
              <span className="mb-2 block text-sm font-semibold">{t("name")}</span>
              <Input autoComplete="name" {...form.register("name")} />
              {form.formState.errors.name ? (
                <span className="mt-1 block text-sm text-orange">{form.formState.errors.name.message}</span>
              ) : null}
            </label>
            <label>
              <span className="mb-2 block text-sm font-semibold">{t("email")}</span>
              <Input type="email" dir="ltr" autoComplete="email" {...form.register("email")} />
              {form.formState.errors.email ? (
                <span className="mt-1 block text-sm text-orange">{form.formState.errors.email.message}</span>
              ) : null}
            </label>
            <label>
              <span className="mb-2 block text-sm font-semibold">{t("phone")}</span>
              <Input type="tel" dir="ltr" autoComplete="tel" {...form.register("phone")} />
              {form.formState.errors.phone ? (
                <span className="mt-1 block text-sm text-orange">{form.formState.errors.phone.message}</span>
              ) : null}
            </label>
            <label>
              <span className="mb-2 block text-sm font-semibold">{t("message")}</span>
              <Textarea {...form.register("message")} placeholder={t(`hints.${role}`)} />
              {form.formState.errors.message ? (
                <span className="mt-1 block text-sm text-orange">{form.formState.errors.message.message}</span>
              ) : null}
            </label>
            <button type="submit" className="h-12 rounded-full bg-orange font-semibold text-white hover:bg-orange-hover">
              {t("submit")}
            </button>
          </form>
        )}
      </Container>
    </section>
  );
}
