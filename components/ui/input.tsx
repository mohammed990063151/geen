import { cn } from "@/lib/utils";

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>): React.ReactElement {
  return (
    <input
      className={cn(
        "h-12 w-full rounded-xl bg-white/5 px-4 text-paper ring-1 ring-white/15 placeholder:text-muted/80 transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange",
        className,
      )}
      {...props}
    />
  );
}
