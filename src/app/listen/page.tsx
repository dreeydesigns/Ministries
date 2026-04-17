import type { Metadata } from "next";
import { DonationCallout } from "@/components/content/donation-callout";
import { ResourceCard } from "@/components/content/resource-card";
import { SectionHeading } from "@/components/content/section-heading";
import { getAudioLibrary } from "@/lib/content";

export const metadata: Metadata = {
  title: "Audio Library",
  description: "Listen to RCM sermons, audiobooks, and teaching series.",
};

export default async function ListenPage() {
  const items = await getAudioLibrary();

  return (
    <>
      <section className="section-shell py-16">
        <SectionHeading
          eyebrow="Listen"
          title="Audio teachings and audiobooks"
          description="Stream teachings by topic, speaker, and series with transcripts for accessibility and SEO."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {items.map((item) => (
            <ResourceCard
              key={item.id}
              href={`/listen/${item.slug}`}
              image={item.thumbnail}
              type={item.category}
              title={item.title}
              description={item.description}
              meta={`${item.duration} - ${item.speaker}`}
            />
          ))}
        </div>
      </section>
      <DonationCallout compact />
    </>
  );
}
