"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeartHandshake, Menu, Search, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/lib/site";
import { siteSettings } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { LiveIndicator } from "@/components/site/live-indicator";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-rcm-border/80 bg-rcm-ivory/95 backdrop-blur">
      <div className="section-shell flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="RCM home">
          <span className="grid size-12 shrink-0 place-items-center rounded-md bg-rcm-navy text-lg font-bold text-rcm-gold">
            RCM
          </span>
          <span className="hidden min-w-0 flex-col leading-tight sm:flex">
            <span className="font-heading text-xl font-bold text-rcm-navy">
              Revelation Christ
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-rcm-fog">
              Ministries
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.slice(1, 8).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium text-rcm-charcoal transition hover:bg-white hover:text-rcm-navy",
                pathname === item.href && "bg-white text-rcm-navy"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/live"
            className="hidden items-center gap-2 rounded-full border border-rcm-border bg-white px-3 py-2 text-sm font-semibold text-rcm-navy hover:border-rcm-blue md:inline-flex"
          >
            <Radio className="size-4 text-rcm-blue" aria-hidden />
            Watch Live
          </Link>
          <Link
            href="/search"
            className="grid size-10 place-items-center rounded-md border border-rcm-border bg-white text-rcm-navy hover:border-rcm-gold"
            aria-label="Search"
          >
            <Search className="size-4" aria-hidden />
          </Link>
          <Button asChild className="hidden h-11 bg-rcm-gold px-4 font-bold text-rcm-navy hover:bg-rcm-gold-lt md:inline-flex">
            <Link href="/give">
              <HeartHandshake className="size-4" aria-hidden />
              Give
            </Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="size-5" aria-hidden />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(92vw,360px)] bg-rcm-ivory">
              <SheetHeader>
                <SheetTitle className="font-heading text-2xl text-rcm-navy">
                  Revelation Christ Ministries
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <LiveIndicator isLive={siteSettings.isLive} />
                <nav className="mt-6 grid gap-2" aria-label="Mobile menu">
                  {siteConfig.nav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "rounded-md border border-transparent px-4 py-3 font-semibold text-rcm-charcoal hover:border-rcm-border hover:bg-white",
                        pathname === item.href && "border-rcm-gold bg-white text-rcm-navy"
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <Button asChild className="mt-6 h-12 w-full bg-rcm-gold font-bold text-rcm-navy hover:bg-rcm-gold-lt">
                  <Link href="/give">Give / Partner</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
