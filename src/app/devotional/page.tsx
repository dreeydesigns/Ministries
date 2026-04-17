import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { devotionalSeries } from "@/lib/site";
import { getDevotionals } from "@/lib/content";
import { SectionHeading } from "@/components/content/section-heading";
import { DonationCallout } from "@/components/content/donation-callout";

export const metadata: Metadata = {
  title: "Daily Devotionals",
  description: "Read today's RCM devotionals and browse the archive by date.",
};

export default async function DevotionalPage() {
  const devotionals = await getDevotionals();
  const today = devotionals[0];

  return (
    <>
      <section className="section-shell grid gap-10 py-16 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <p className="eyebrow">Daily devotionals</p>
          <h1 className="mt-3 font-heading text-5xl font-bold leading-tight text-rcm-navy">
            Scripture-rich encouragement for every morning
          </h1>
          <p className="mt-5 text-lg text-rcm-fog">
            RCM publishes three devotional streams for daily spiritual nourishment,
            each with shareable links and archive access.
          </p>
          <Link
            href={`/devotional/${today.date}`}
            className="mt-8 inline-flex rounded-md bg-rcm-gold px-5 py-3 font-bold text-rcm-navy hover:bg-rcm-gold-lt"
          >
            Read today&apos;s devotional
          </Link>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-rcm-border bg-rcm-slate">
          <Image src={today.image.src} alt={today.image.alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="section-shell">
          <SectionHeading eyebrow="Series" title="Three daily devotional streams" />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {devotionalSeries.map((series) => (
              <article key={series.id} className="rounded-lg border border-rcm-border bg-rcm-ivory p-5">
                <h2 className="text-xl font-bold text-rcm-navy">{series.title}</h2>
                <p className="mt-3 text-sm text-rcm-fog">{series.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-16">
        <SectionHeading eyebrow="Archive" title="Previous devotionals" />
        <div className="mt-8 grid gap-4">
          {devotionals.map((item) => (
            <Link key={item.id} href={`/devotional/${item.date}`} className="rounded-lg border border-rcm-border bg-white p-5 transition hover:border-rcm-gold">
              <p className="data-font text-sm text-rcm-gold">{item.date} - {item.seriesTitle}</p>
              <h2 className="mt-2 text-2xl font-bold text-rcm-navy">{item.title}</h2>
              <p className="mt-2 text-sm text-rcm-fog">{item.scriptureReference}</p>
            </Link>
          ))}
        </div>
      </section>
      <DonationCallout compact title="Partner with the devotional ministry that encourages readers every day." />
    </>
  );
}
