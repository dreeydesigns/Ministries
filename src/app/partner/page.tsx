import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/content/section-heading";
import { getPartnerContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Partner",
  description: "Partner with RCM through prayer, giving, volunteering, and free resource distribution.",
};

export default async function PartnerPage() {
  const { campaigns, testimonials, partners } = await getPartnerContent();

  return (
    <section className="section-shell py-16">
      <SectionHeading
        eyebrow="Partnership"
        title="The work is free to receive because partners choose to carry it"
        description="Partnership includes prayer, giving, volunteering, resource distribution, event support, and testimony sharing."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {campaigns.map((campaign) => (
          <article key={campaign.id} className="rounded-lg border border-rcm-border bg-white p-6">
            <p className="eyebrow">{campaign.cause.replaceAll("-", " ")}</p>
            <h2 className="mt-3 text-2xl font-bold text-rcm-navy">{campaign.title}</h2>
            <p className="mt-3 text-rcm-fog">{campaign.description}</p>
            <p className="data-font mt-4 text-rcm-navy">
              Goal: {campaign.currency} {campaign.goal.toLocaleString()}
            </p>
            <Button asChild className="mt-5 bg-rcm-gold text-rcm-navy hover:bg-rcm-gold-lt">
              <Link href={`/give?campaign=${campaign.slug}`}>Support this campaign</Link>
            </Button>
          </article>
        ))}
      </div>

      <section id="stories" className="mt-16">
        <SectionHeading eyebrow="Impact stories" title="What free resources make possible" />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {testimonials.map((story) => (
            <article key={story.id} className="rounded-lg border border-rcm-border bg-white p-5">
              <div className="flex items-center gap-4">
                <div className="relative size-16 overflow-hidden rounded-full bg-rcm-slate">
                  <Image src={story.image.src} alt={story.image.alt} fill sizes="64px" className="object-cover" />
                </div>
                <div>
                  <h3 className="font-bold text-rcm-navy">{story.firstName}</h3>
                  <p className="text-sm text-rcm-fog">{story.country}</p>
                </div>
              </div>
              <p className="mt-4 text-rcm-charcoal">&quot;{story.text}&quot;</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading eyebrow="Serve" title="Ways to participate" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {partners.map((partner) => (
            <article key={partner.id} className="overflow-hidden rounded-lg border border-rcm-border bg-white">
              <div className="relative aspect-[4/3] bg-rcm-slate">
                <Image src={partner.image.src} alt={partner.image.alt} fill sizes="33vw" className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-rcm-navy">{partner.name}</h3>
                <p className="mt-3 text-sm text-rcm-fog">{partner.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
