"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Input } from "@/components/ui/input";

export function NewsletterSection(): React.ReactElement {
  const t = useTranslations("newsletter");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t("email"));
      setDone(false);
      return;
    }
    setError("");
    setDone(true);
  }

  return (
    <section className="pb-16 sm:pb-24">
      <Container>
        <div className="rounded-[2rem] bg-navy px-6 py-10 ring-1 ring-white/10 sm:px-10">
          <p className="text-sm font-semibold tracking-[0.16em] text-orange">{t("eyebrow")}</p>
          <h2 className="mt-3 max-w-xl text-3xl font-extrabold sm:text-4xl">{t("title")}</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted">{t("subtitle")}</p>
          {done ? (
            <p className="mt-6 rounded-2xl bg-white/5 px-4 py-4 text-sm leading-7" role="status">
              {t("success")}
            </p>
          ) : (
            <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row" noValidate>
              <label className="sr-only" htmlFor="newsletter-email">
                {t("placeholder")}
              </label>
              <Input
                id="newsletter-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                dir="ltr"
                placeholder={t("placeholder")}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "newsletter-error" : undefined}
              />
              <button
                type="submit"
                className="h-12 shrink-0 rounded-full bg-orange px-6 font-semibold text-white transition-colors duration-300 hover:bg-orange-hover"
              >
                {t("submit")}
              </button>
              {error ? (
                <p id="newsletter-error" role="alert" className="text-sm text-orange sm:hidden">
                  {error}
                </p>
              ) : null}
            </form>
          )}
          {error && !done ? (
            <p role="alert" className="mt-3 hidden text-sm text-orange sm:block">
              {error}
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
