"use client";

import { useLocale } from "next-intl";

export function ValleyHome(): React.ReactElement {
  const locale = useLocale();
  const src = `/fernhollow/index.html?lang=${locale === "en" ? "en" : "ar"}`;

  return (
    <iframe
      src={src}
      title={locale === "en" ? "GHEEN" : "غين"}
      className="fixed inset-0 z-[70] h-[100dvh] w-full border-0 bg-black"
      allow="autoplay"
    />
  );
}
