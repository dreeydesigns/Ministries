import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/content/section-heading";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "The mission, vision, and global calling of Revelation Christ Ministries.",
};

export default function AboutPage() {
  return (
    <section className="section-shell py-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <p className="eyebrow">About RCM</p>
          <h1 className="mt-3 font-heading text-5xl font-bold leading-tight text-rcm-navy">
            A media ministry without walls.
          </h1>
          <p className="mt-5 text-lg text-rcm-fog">{siteConfig.mission}</p>
          <p className="mt-5 text-rcm-charcoal">
            Revelation Christ Ministries exists to make Christ-centered teaching,
            prayer, worship, and daily encouragement accessible to people across
            Africa and the nations. The platform is built as a distribution
            center for grace: free resources first, partnership presented with
            honor, and every visitor welcomed with dignity.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-rcm-border bg-rcm-slate">
          <Image src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80" alt="Global community gathered in friendship" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
        </div>
      </div>
      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {[
          ["Vision", "To become a trusted African-rooted global Christian media platform for free resources, live worship, and welcoming community."],
          ["Beliefs", "Scripture is handled with care, reviewed pastorally, and presented without manipulation or transactional promises."],
          ["Global mandate", "The Gospel is carried through books, audio, video, daily devotionals, events, prayer, and generous partnership."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-lg border border-rcm-border bg-white p-6">
            <h2 className="text-2xl font-bold text-rcm-navy">{title}</h2>
            <p className="mt-3 text-rcm-fog">{copy}</p>
          </article>
        ))}
      </div>
      <div className="mt-16">
        <SectionHeading eyebrow="Pastoral voice" title="Warm, authoritative, never commercial" />
        <p className="mt-5 max-w-4xl text-lg text-rcm-charcoal">
          The voice of RCM is pastoral and clear. It names scripture, explains
          access simply, honors donors without pressure, and avoids hype,
          spiritual manipulation, or exaggerated claims.
        </p>
      </div>
    </section>
  );
}
