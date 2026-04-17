import type { Metadata } from "next";
import { ResourceCard } from "@/components/content/resource-card";
import { DonationCallout } from "@/components/content/donation-callout";
import { SectionHeading } from "@/components/content/section-heading";
import { getEvents } from "@/lib/content";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming RCM crusades, conferences, concerts, and prayer streams.",
};

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <>
      <section className="section-shell py-16">
        <SectionHeading
          eyebrow="Events"
          title="Crusades, conferences, concerts, and prayer streams"
          description="Events can include registration, venue details, live links, and event-specific giving."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {events.map((event) => (
            <ResourceCard
              key={event.id}
              href={`/events/${event.slug}`}
              image={event.image}
              type={event.isOnline ? "Online" : "In person"}
              title={event.title}
              description={event.description}
              meta={new Date(event.datetime).toLocaleString("en", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            />
          ))}
        </div>
      </section>
      <DonationCallout compact />
    </>
  );
}
