import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LiveIndicator } from "@/components/site/live-indicator";

export function HeroBanner({ isLive }: { isLive: boolean }) {
  return (
    <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-rcm-navy text-white">
      <Image
        src="https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1800&q=80"
        alt="Diverse congregation gathered in worship"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-rcm-navy via-rcm-navy/82 to-rcm-navy/30" />
      <div className="section-shell relative z-10 flex min-h-[calc(100svh-5rem)] items-center py-16">
        <div className="max-w-3xl">
          <LiveIndicator isLive={isLive} className="border-white/20 bg-white/10 text-white" />
          <h1 className="mt-8 font-heading text-5xl font-bold leading-[1.03] text-white md:text-7xl lg:text-8xl">
            The Gospel made free for every nation.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/84 md:text-xl">
            Revelation Christ Ministries is a global media hub for free books,
            daily devotionals, live broadcasts, worship, prayer, and partnership
            in the Great Commission.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="h-14 bg-rcm-gold px-6 font-bold text-rcm-navy hover:bg-rcm-gold-lt">
              <Link href="/live">
                <Radio className="size-5" aria-hidden />
                Watch Live
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-14 border-white/40 bg-white/10 px-6 font-bold text-white hover:bg-white hover:text-rcm-navy">
              <Link href="/devotional">
                <BookOpen className="size-5" aria-hidden />
                Read Today
              </Link>
            </Button>
            <Button asChild variant="link" className="h-14 justify-start px-0 font-bold text-rcm-gold">
              <Link href="/books">
                Browse free books
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
