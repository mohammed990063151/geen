import type { Metadata, Viewport } from "next";
import { Source_Sans_3, Tajawal } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { isLocale, routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-source",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1E2540",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams(): Array<{ locale: Locale }> {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: {
      default: t("title"),
      template: `%s | ${t("title")}`,
    },
    description: t("description"),
    alternates: {
      languages: {
        ar: "/ar",
        en: "/en",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}): Promise<React.ReactElement> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations("common");

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${tajawal.variable} ${sourceSans.variable}`}
    >
      <body className={cn("min-h-dvh antialiased", locale === "ar" ? "font-arabic" : "font-latin")}>
        <NextIntlClientProvider messages={messages}>
          <SiteChrome
            header={
              <>
                <ScrollProgress />
                <a className="skip-link" href="#main">
                  {t("skip")}
                </a>
                <Suspense fallback={<div className="h-16 sm:h-20" />}>
                  <Header />
                </Suspense>
              </>
            }
            footer={<Footer />}
          >
            <main id="main">{children}</main>
          </SiteChrome>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
