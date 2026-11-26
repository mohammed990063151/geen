"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

export default function LocaleError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}): React.ReactElement {
  const t = useTranslations("common");

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-start justify-center px-4 pt-24">
      <h1 className="text-4xl font-extrabold">{t("errorTitle")}</h1>
      <p className="mt-4 leading-7 text-muted">{t("errorBody")}</p>
      <div className="mt-6 flex gap-3">
        <button type="button" onClick={reset} className="h-11 rounded-full bg-orange px-5 font-semibold text-white">
          {t("retry")}
        </button>
        <Link href="/" className="inline-flex h-11 items-center rounded-full px-5 ring-1 ring-white/20">
          {t("home")}
        </Link>
      </div>
    </div>
  );
}
