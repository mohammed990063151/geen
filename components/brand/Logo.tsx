import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export function LogoMark({ className }: { className?: string }): React.ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path d="M32 4 38 10 32 16 26 10 32 4Z" fill="currentColor" />
      <path d="M32 16v5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M32 22 38 28 32 34 26 28 32 22Z" fill="currentColor" />
      <path
        d="M18 20h28v9H34v12c0 8-5 13-12 13s-8-4-8-9h8c0 2 1 3 3 3s4-2 4-6V29H18V20Z"
        fill="currentColor"
      />
      <path d="M44 36 50 42 44 48 38 42 44 36Z" fill="#FF5B00" />
    </svg>
  );
}

export function Logo({
  locale,
  className,
}: {
  locale: string;
  className?: string;
}): React.ReactElement {
  const arabic = locale !== "en";
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-paper", className)}>
      <LogoMark className="h-11 w-11 shrink-0" />
      <span className="flex min-w-0 flex-col leading-none">
        <span className={cn("font-extrabold", arabic ? "text-xl" : "text-lg tracking-[0.18em]")}>
          {arabic ? siteConfig.nameAr : siteConfig.nameEn}
        </span>
        <span className="mt-1 text-[10px] font-semibold tracking-[0.28em] text-orange">
          {siteConfig.experiences.toUpperCase()}
        </span>
      </span>
    </span>
  );
}
