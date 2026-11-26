import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }): React.ReactElement {
  return <div className={cn("animate-pulse rounded-xl bg-white/10", className)} />;
}
