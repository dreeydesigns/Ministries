import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DonationCallout } from "@/components/content/donation-callout";
import { JsonLd } from "@/components/content/json-ld";
import { ShareToolbar } from "@/components/content/share-toolbar";
import { getEvent, getEvents } from "@/lib/content";
import { eventJsonLd } from "@/lib/seo/structured-data";
import { siteConfig } from "@/lib/site";

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug);
  return event ? { title: event.title, description: event.description } : {};
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) notFound();
  const url = `${siteConfig.url}/events/${event.slug}`;

  return (
    <>
      <JsonLd data={eventJsonLd(event)} />
      <section className="section-shell grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <p className="eyebrow">{event.isOnline ? "Online event" : "Ministry event"}</p>
          <h1 className="mt-3 font-heading text-5xl font-bold leading-tight text-rcm-navy">
            {event.title}
          </h1>
          <p className="data-font mt-4 text-rcm-gold">
            {new Date(event.datetime).toLocaleString("en", {
              dateStyle: "full",
              timeStyle: "short",
            })}
          </p>
          <p className="mt-5 flex items-center gap-2 text-rcm-fog">
            <MapPin className="size-5 text-rcm-gold" aria-hidden />
            {event.location}
          </p>
          <p className="mt-6 text-lg text-rcm-charcoal">{event.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {event.registrationUrl ? (
              <Button asChild className="h-12 bg-rcm-gold font-bold text-rcm-navy hover:bg-rcm-gold-lt">
                <Link href={event.registrationUrl}>Register / RSVP</Link>
              </Button>
            ) : null}
            {event.hasLiveStream ? (
              <Button asChild variant="outline" className="h-12">
                <Link href="/live">
                  <Radio className="size-4" aria-hidden />
                  Watch live
                </Link>
              </Button>
            ) : null}
          </div>
          <div className="mt-8">
            <ShareToolbar title={event.title} url={url} />
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-rcm-border bg-rcm-slate">
          <Image src={event.image.src} alt={event.image.alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
        </div>
      </section>
      <DonationCallout compact title="Sponsor event outreach and resource distribution." />
    </>
  );
}
