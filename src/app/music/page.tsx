import type { Metadata } from "next";
import Image from "next/image";
import { AudioPlayer } from "@/components/media/audio-player";
import { DonationCallout } from "@/components/content/donation-callout";
import { SectionHeading } from "@/components/content/section-heading";
import { getMusic } from "@/lib/content";

export const metadata: Metadata = {
  title: "Music",
  description: "Worship music and music videos from Revelation Christ Ministries.",
};

export default async function MusicPage() {
  const releases = await getMusic();

  return (
    <>
      <section className="section-shell py-16">
        <SectionHeading
          eyebrow="Music"
          title="Worship for prayer, devotion, and mission"
          description="Songs are organized by album and event, with streaming, sharing, and future lyrics support."
        />
        <div className="mt-10 grid gap-8">
          {releases.map((release) => (
            <article key={release.id} className="grid gap-6 rounded-lg border border-rcm-border bg-white p-5 lg:grid-cols-[320px_1fr]">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-rcm-slate">
                <Image src={release.coverArt.src} alt={release.coverArt.alt} fill sizes="320px" className="object-cover" />
              </div>
              <div>
                <p className="eyebrow">{release.category}</p>
                <h2 className="mt-3 font-heading text-3xl font-bold text-rcm-navy">
                  {release.albumTitle}
                </h2>
                <p className="mt-2 text-rcm-fog">{release.artist}</p>
                <p className="mt-4 text-rcm-charcoal">{release.description}</p>
                <div className="mt-6 grid gap-4">
                  {release.tracks.map((track) => (
                    <AudioPlayer key={track.title} src={track.audioUrl} title={`${track.title} (${track.duration})`} />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <DonationCallout compact title="Partner with worship and media that remains free to stream." />
    </>
  );
}
