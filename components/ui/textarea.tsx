import { cn } from "@/lib/utils";

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>): React.ReactElement {
  return (
    <textarea
      className={cn(
        "min-h-32 w-full rounded-xl bg-white/5 px-4 py-3 text-paper ring-1 ring-white/15 placeholder:text-muted/80 transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange",
        className,
      )}
      {...props}
    />
  );
}
