import Link from "next/link";
import { HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DonationCallout({
  compact = false,
  title = "This resource is free because partners make distribution possible.",
  description = "Your giving helps books, teachings, devotionals, and broadcasts reach people without a paywall.",
}: {
  compact?: boolean;
  title?: string;
  description?: string;
}) {
  return (
    <section className="border-y border-rcm-border bg-white">
      <div className="section-shell flex flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between">
        <div className={compact ? "max-w-2xl" : "max-w-3xl"}>
          <p className="eyebrow">Partnership</p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-rcm-navy md:text-3xl">
            {title}
          </h2>
          {!compact ? <p className="mt-3 text-rcm-fog">{description}</p> : null}
        </div>
        <Button asChild className="h-12 shrink-0 bg-rcm-gold font-bold text-rcm-navy hover:bg-rcm-gold-lt">
          <Link href="/give">
            <HeartHandshake className="size-5" aria-hidden />
            Give / Partner
          </Link>
        </Button>
      </div>
    </section>
  );
}
