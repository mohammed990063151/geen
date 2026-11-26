import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ValleyHome } from "@/components/home/ValleyHome";
import { isLocale } from "@/i18n/routing";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<React.ReactElement> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  return <ValleyHome />;
}
