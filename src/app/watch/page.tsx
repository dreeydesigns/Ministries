import type { Metadata } from "next";
import { DonationCallout } from "@/components/content/donation-callout";
import { ResourceCard } from "@/components/content/resource-card";
import { SectionHeading } from "@/components/content/section-heading";
import { getVideos } from "@/lib/content";

export const metadata: Metadata = {
  title: "Watch",
  description: "Watch RCM sermons, worship, events, and ministry broadcasts.",
};

export default async function WatchPage() {
  const items = await getVideos();

  return (
    <>
      <section className="section-shell py-16">
        <SectionHeading
          eyebrow="Watch"
          title="On-demand messages and worship"
          description="Browse sermons, conferences, interviews, crusades, and worship gatherings."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {items.map((item) => (
            <ResourceCard
              key={item.id}
              href={`/watch/${item.slug}`}
              image={item.thumbnail}
              type={item.category}
              title={item.title}
              description={item.description}
              meta={`${item.duration} - ${item.captionsAvailable ? "Captions available" : "Captions pending"}`}
            />
          ))}
        </div>
      </section>
      <DonationCallout compact />
    </>
  );
}
