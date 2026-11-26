import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  className,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
}): React.ReactElement {
  return (
    <header className={cn("pb-8 pt-28 sm:pb-12 sm:pt-32", className)}>
      <p className="text-sm font-semibold tracking-[0.18em] text-orange">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">{title}</h1>
      {subtitle ? <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg">{subtitle}</p> : null}
    </header>
  );
}
