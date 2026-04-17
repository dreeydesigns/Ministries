import Link from "next/link";
import { BookOpen, CalendarDays, Radio, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DonationCallout } from "@/components/content/donation-callout";
import { FadeIn } from "@/components/content/fade-in";
import { HeroBanner } from "@/components/content/hero-banner";
import { ResourceCard } from "@/components/content/resource-card";
import { SectionHeading } from "@/components/content/section-heading";
import { NewsletterSignup } from "@/components/forms/newsletter-signup";
import { LiveIndicator } from "@/components/site/live-indicator";
import { getHomeContent } from "@/lib/content";

export default async function HomePage() {
  const content = await getHomeContent();

  return (
    <>
      <HeroBanner isLive={content.settings.isLive} />

      <section className="bg-white py-10">
        <div className="section-shell grid gap-4 md:grid-cols-3">
          {[
            { label: "Watch Live", href: "/live", icon: Radio },
            { label: "Read Devotional", href: "/devotional", icon: BookOpen },
            { label: "Free Books", href: "/books", icon: Sparkles },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex min-h-24 items-center gap-4 rounded-lg border border-rcm-border bg-rcm-ivory p-5 transition hover:border-rcm-gold"
              >
                <span className="grid size-12 place-items-center rounded-md bg-rcm-gold text-rcm-navy">
                  <Icon className="size-6" aria-hidden />
                </span>
                <span className="text-lg font-bold text-rcm-navy">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="py-16">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <FadeIn>
            <div>
              <SectionHeading
                eyebrow="Today in the Word"
                title={content.latestDevotional.title}
                description={content.latestDevotional.reflection}
              />
              <blockquote className="scripture mt-6">
                &quot;{content.latestDevotional.scripture}&quot;{" "}
                <span className="text-lg not-italic text-rcm-fog">
                  {content.latestDevotional.scriptureReference} {content.latestDevotional.scriptureTranslation}
                </span>
              </blockquote>
              <Button asChild className="mt-8 h-12 bg-rcm-gold font-bold text-rcm-navy hover:bg-rcm-gold-lt">
                <Link href={`/devotional/${content.latestDevotional.date}`}>
                  Read today&apos;s devotional
                </Link>
              </Button>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="rounded-lg border border-rcm-border bg-white p-6">
              <LiveIndicator isLive={content.settings.isLive} />
              <h2 className="mt-4 font-heading text-3xl font-bold text-rcm-navy">
                {content.settings.isLive ? "Join the broadcast now" : content.settings.liveTitle}
              </h2>
              <p className="mt-4 text-rcm-fog">
                When no broadcast is active, the live page shows the next
                scheduled stream, prayer request access, and recent messages.
              </p>
              <Button asChild variant="outline" className="mt-6 h-12">
                <Link href="/live">Open live page</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="section-shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Free library"
              title="Books and teachings made available without cost"
              description="Browse Gospel-centered resources that can be read, downloaded, heard, and shared."
            />
            <Button asChild variant="outline" className="h-12">
              <Link href="/books">View all books</Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {content.featuredBooks.map((book) => (
              <ResourceCard
                key={book.id}
                href={`/books/${book.slug}`}
                image={book.cover}
                type="Book"
                title={book.title}
                description={book.description}
                meta={`${book.chapters.length} chapters`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="section-shell grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Listen"
              title="Audio teachings for daily formation"
              description="Sermons, audiobooks, prayer teachings, and transcripts built for mobile listeners."
            />
            <div className="mt-8 grid gap-4">
              {content.latestAudio.map((item) => (
                <ResourceCard
                  key={item.id}
                  href={`/listen/${item.slug}`}
                  image={item.thumbnail}
                  type={item.category}
                  title={item.title}
                  description={item.description}
                  meta={item.duration}
                />
              ))}
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Watch"
              title="Messages, worship, and on-demand ministry"
              description="Recent broadcasts remain available for visitors who discover the ministry later."
            />
            <div className="mt-8 grid gap-4">
              {content.latestVideos.map((item) => (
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
        </div>
      </section>

      <DonationCallout />

      <section className="py-16">
        <div className="section-shell grid gap-10 lg:grid-cols-[1fr_0.75fr]">
          <div>
            <SectionHeading
              eyebrow="Events"
              title="Upcoming crusades, prayer streams, and ministry gatherings"
            />
            <div className="mt-8 grid gap-4">
              {content.upcomingEvents.map((event) => (
                <Link
                  key={event.id}
                  href={`/events/${event.slug}`}
                  className="flex flex-col gap-4 rounded-lg border border-rcm-border bg-white p-5 transition hover:border-rcm-gold md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <p className="data-font text-sm text-rcm-gold">
                      {new Date(event.datetime).toLocaleString("en", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-rcm-navy">{event.title}</h3>
                    <p className="mt-1 text-sm text-rcm-fog">{event.location}</p>
                  </div>
                  <CalendarDays className="size-6 text-rcm-gold" aria-hidden />
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-rcm-border bg-white p-6">
            <p className="eyebrow">Subscribe</p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-rcm-navy">
              Devotionals and broadcast alerts
            </h2>
            <p className="mt-4 text-rcm-fog">
              Sign up for ministry updates, daily encouragement, and partner stories.
            </p>
            <div className="mt-6">
              <NewsletterSignup />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
