import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";

export default async function NotFound(): Promise<React.ReactElement> {
  const t = await getTranslations("common");

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-start justify-center px-4 pt-24">
      <h1 className="text-4xl font-extrabold">{t("notFoundTitle")}</h1>
      <p className="mt-4 leading-7 text-muted">{t("notFoundBody")}</p>
      <Link href="/" className="mt-6 inline-flex h-11 items-center rounded-full bg-orange px-5 font-semibold text-white">
        {t("home")}
      </Link>
    </div>
  );
}
