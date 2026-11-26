import { getLocale, getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import { services } from "@/data/company";
import { pick } from "@/lib/locale";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/brand/Logo";
import { Link } from "@/i18n/routing";

export async function Footer(): Promise<React.ReactElement> {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const locale = await getLocale();
  const year = new Date().getFullYear();
  const tagline = locale === "en" ? siteConfig.taglineEn : siteConfig.taglineAr;

  return (
    <footer className="mt-8 border-t border-white/10 bg-navy-ink">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo locale={locale} />
          <p className="mt-4 max-w-xs text-sm leading-7 text-muted">{tagline}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-orange">{t("explore")}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-orange" href="/">{nav("home")}</Link></li>
            <li><Link className="hover:text-orange" href={{ pathname: "/", hash: "about" }}>{nav("about")}</Link></li>
            <li><Link className="hover:text-orange" href={{ pathname: "/", hash: "services" }}>{nav("services")}</Link></li>
            <li><Link className="hover:text-orange" href={{ pathname: "/", hash: "works" }}>{nav("works")}</Link></li>
            <li><Link className="hover:text-orange" href="/contact">{nav("contact")}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-orange">{t("services")}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.id}>
                <Link className="hover:text-orange" href={{ pathname: "/", hash: "services" }}>
                  {pick(locale, service.title)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-orange">{t("contact")}</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>{locale === "en" ? siteConfig.cityEn : siteConfig.cityAr}</li>
            <li>
              <a className="hover:text-paper" href={siteConfig.phoneHref} dir="ltr">
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a className="hover:text-paper" href={`mailto:${siteConfig.email}`} dir="ltr">
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <Container className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-5 text-xs text-muted">
        <p>
          {year} {locale === "en" ? siteConfig.nameEn : siteConfig.nameAr}. {t("rights")}
        </p>
        <p className="tracking-[0.22em] text-orange">{siteConfig.experiences.toUpperCase()}</p>
      </Container>
    </footer>
  );
}
