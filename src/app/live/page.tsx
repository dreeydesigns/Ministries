import type { Metadata } from "next";
import Link from "next/link";
import { CalendarClock, MessageCircle, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DonationCallout } from "@/components/content/donation-callout";
import { ResourceCard } from "@/components/content/resource-card";
import { SectionHeading } from "@/components/content/section-heading";
import { VideoEmbed } from "@/components/media/video-embed";
import { LiveIndicator } from "@/components/site/live-indicator";
import { getSiteSettings, getVideos } from "@/lib/content";

export const metadata: Metadata = {
  title: "Watch Live",
  description: "Join RCM live broadcasts, prayer streams, and archived messages.",
};

export default async function LivePage() {
  const settings = await getSiteSettings();
  const videos = await getVideos();

  return (
    <>
      <section className="section-shell py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Live broadcast"
            title={settings.isLive ? settings.liveTitle : "The next broadcast is being prepared"}
            description="When RCM is live, this page carries the primary stream, a backup link, prayer access, and a graceful fallback if the provider lags."
          />
          <LiveIndicator isLive={settings.isLive} />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div>
            {settings.isLive ? (
              <VideoEmbed src={settings.liveStreamUrl} title={settings.liveTitle} />
            ) : (
              <div className="grid min-h-[360px] place-items-center rounded-lg border border-rcm-border bg-white p-8 text-center">
                <div>
                  <Radio className="mx-auto size-12 text-rcm-blue" aria-hidden />
                  <h1 className="mt-5 font-heading text-4xl font-bold text-rcm-navy">
                    We are not live right now
                  </h1>
                  <p className="mt-4 text-rcm-fog">
                    The next scheduled broadcast is listed here, and recent
                    messages remain available below.
                  </p>
                  <p className="data-font mt-5 text-rcm-navy">
                    {new Date(settings.nextBroadcastAt).toLocaleString("en", {
                      dateStyle: "full",
                      timeStyle: "short",
                    })}
                  </p>
                </div>
              </div>
            )}
          </div>
          <aside className="grid gap-4">
            <div className="rounded-lg border border-rcm-border bg-white p-5">
              <CalendarClock className="size-6 text-rcm-gold" aria-hidden />
              <h2 className="mt-3 text-xl font-bold text-rcm-navy">Backup stream</h2>
              <p className="mt-2 text-sm text-rcm-fog">
                If the embedded stream is unavailable, use the backup provider link.
              </p>
              <Button asChild variant="outline" className="mt-4">
                <a href={settings.backupStreamUrl} target="_blank" rel="noreferrer">
                  Open backup
                </a>
              </Button>
            </div>
            <div className="rounded-lg border border-rcm-border bg-white p-5">
              <MessageCircle className="size-6 text-rcm-blue" aria-hidden />
              <h2 className="mt-3 text-xl font-bold text-rcm-navy">Prayer request</h2>
              <p className="mt-2 text-sm text-rcm-fog">
                Share a prayer request with the pastoral team without any giving requirement.
              </p>
              <Button asChild className="mt-4 bg-rcm-gold text-rcm-navy hover:bg-rcm-gold-lt">
                <Link href="/contact#prayer">Send prayer request</Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="section-shell">
          <SectionHeading eyebrow="Recent broadcasts" title="Watch after the live moment" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {videos.map((item) => (
              <ResourceCard
                key={item.id}
                href={`/watch/${item.slug}`}
                image={item.thumbnail}
                type={item.category}
                title={item.title}
                description={item.description}
                meta={item.duration}
              />
            ))}
          </div>
        </div>
      </section>
      <DonationCallout compact title="Partner with live ministry that reaches people wherever they are." />
    </>
  );
}
