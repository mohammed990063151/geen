"use client";

import { Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Link, usePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { useSearchParams } from "next/navigation";

const links = [
  { href: { pathname: "/", hash: "about" }, key: "about" },
  { href: { pathname: "/", hash: "services" }, key: "services" },
  { href: { pathname: "/", hash: "works" }, key: "works" },
  { href: "/contact", key: "contact" },
] as const;

function isActive(pathname: string, href: string | { pathname: string; hash?: string }): boolean {
  if (typeof href !== "string") return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header(): React.ReactElement {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const search = useSearchParams();
  const [solid, setSolid] = useState(pathname !== "/");
  const [open, setOpen] = useState(false);
  const query = search.toString();
  const languageHref = query ? `${pathname}?${query}` : pathname;
  const otherLocale = locale === "ar" ? "en" : "ar";

  useEffect(() => {
    const onScroll = () => setSolid(pathname !== "/" || window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        solid
          ? "bg-navy-deep shadow-[0_1px_0_rgba(255,255,255,0.06)]"
          : "bg-gradient-to-b from-navy-deep via-navy-deep/80 to-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-3 sm:h-20">
        <Link href="/" aria-label={locale === "ar" ? "غين" : "GHEEN"} className="rounded-full">
          <Logo locale={locale} />
        </Link>
        <nav aria-label={t("primary")} className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium text-paper/80 transition-colors duration-300 hover:bg-white/10 hover:text-paper",
                isActive(pathname, link.href) && "bg-white/10 text-paper",
              )}
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href={languageHref}
            locale={otherLocale}
            className="inline-flex h-11 items-center rounded-full px-3 text-sm font-semibold text-paper ring-1 ring-white/20 transition-colors duration-300 hover:bg-white/10"
            hrefLang={otherLocale}
          >
            {t("language")}
          </Link>
          <Link
            href={{ pathname: "/", hash: "enquiry" }}
            className="hidden h-11 items-center rounded-full bg-orange px-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-orange-hover sm:inline-flex"
          >
            {t("enquire")}
          </Link>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-paper ring-1 ring-white/20 transition-colors duration-300 hover:bg-white/10 lg:hidden"
              aria-label={t("menu")}
            >
              <Menu className="h-5 w-5" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-[fade-in_300ms_ease]" />
              <Dialog.Content className="fixed inset-y-0 end-0 z-50 flex w-[min(100%,22rem)] flex-col bg-navy-deep p-6 shadow-2xl">
                <div className="flex items-center justify-between">
                  <Dialog.Title className="text-lg font-bold">{t("menuTitle")}</Dialog.Title>
                  <Dialog.Close
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-white/20"
                    aria-label={t("close")}
                  >
                    <X className="h-5 w-5" />
                  </Dialog.Close>
                </div>
                <nav className="mt-8 flex flex-col gap-2" aria-label={t("primary")}>
                  {links.map((link) => (
                    <Link
                      key={link.key}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="rounded-2xl px-4 py-3 text-lg font-semibold hover:bg-white/10"
                      aria-current={isActive(pathname, link.href) ? "page" : undefined}
                    >
                      {t(link.key)}
                    </Link>
                  ))}
                </nav>
                <Button asChild size="lg" className="mt-6">
                  <Link href={{ pathname: "/", hash: "enquiry" }} onClick={() => setOpen(false)}>
                    {t("enquire")}
                  </Link>
                </Button>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </Container>
    </header>
  );
}
