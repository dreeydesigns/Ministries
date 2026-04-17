import Link from "next/link";
import { Mail, MapPin, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { NewsletterSignup } from "@/components/forms/newsletter-signup";

export function SiteFooter() {
  return (
    <footer className="border-t border-rcm-border bg-rcm-navy text-white">
      <div className="section-shell grid gap-10 py-14 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <p className="font-heading text-3xl font-bold text-rcm-gold">
            Revelation Christ Ministries
          </p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/78">
            Free Gospel resources, daily encouragement, live ministry, and a
            partnership invitation for the nations.
          </p>
          <div className="mt-6 grid gap-3 text-sm text-white/78">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 text-rcm-gold" aria-hidden />
              African-rooted, global in reach
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail className="size-4 text-rcm-gold" aria-hidden />
              hello@revelationchristministries.org
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="size-4 text-rcm-gold" aria-hidden />
              Secure giving, privacy-first forms, and accessible media
            </span>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-rcm-gold">
            Explore
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-white/78">
            {siteConfig.nav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-rcm-gold">
                {item.label}
              </Link>
            ))}
            <Link href="/privacy" className="hover:text-rcm-gold">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-rcm-gold">
              Terms
            </Link>
            <Link href="/donation-policy" className="hover:text-rcm-gold">
              Donation Policy
            </Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-rcm-gold">
            Stay encouraged
          </h2>
          <p className="mt-5 text-sm text-white/78">
            Receive devotionals, broadcast alerts, and partner updates.
          </p>
          <div className="mt-5">
            <NewsletterSignup tone="dark" />
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="section-shell flex flex-col gap-3 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Revelation Christ Ministries. All rights reserved.</p>
          <p>No free resource is gated by donation or account creation.</p>
        </div>
      </div>
    </footer>
  );
}
