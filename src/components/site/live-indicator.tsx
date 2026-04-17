import { cn } from "@/lib/utils";

export function LiveIndicator({
  isLive,
  className,
}: {
  isLive: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold",
        isLive
          ? "border-rcm-blue/40 bg-rcm-blue/10 text-rcm-navy"
          : "border-rcm-border bg-white/80 text-rcm-fog",
        className
      )}
      aria-label={isLive ? "Live broadcast is active" : "No live broadcast right now"}
    >
      <span
        className={cn(
          "size-2 rounded-full",
          isLive ? "animate-pulse bg-rcm-blue" : "bg-rcm-fog"
        )}
      />
      {isLive ? "LIVE NOW" : "NEXT LIVE"}
    </span>
  );
}
