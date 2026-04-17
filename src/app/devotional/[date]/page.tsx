import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { DonationCallout } from "@/components/content/donation-callout";
import { JsonLd } from "@/components/content/json-ld";
import { ShareToolbar } from "@/components/content/share-toolbar";
import { getDevotional, getDevotionals } from "@/lib/content";
import { devotionalJsonLd } from "@/lib/seo/structured-data";
import { siteConfig } from "@/lib/site";

export async function generateStaticParams() {
  const devotionals = await getDevotionals();
  return devotionals.map((item) => ({ date: item.date }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ date: string }>;
}): Promise<Metadata> {
  const { date } = await params;
  const devotional = await getDevotional(date);
  return devotional ? { title: devotional.title, description: devotional.reflection } : {};
}

export default async function DevotionalDetailPage({
  params,
}: {
  params: Promise<{ date: string }>;
}) {
  const { date } = await params;
  const devotional = await getDevotional(date);
  if (!devotional) notFound();
  const url = `${siteConfig.url}/devotional/${devotional.date}`;

  return (
    <>
      <JsonLd data={devotionalJsonLd(devotional)} />
      <article className="section-shell py-16">
        <div className="mx-auto max-w-4xl">
          <p className="eyebrow">{devotional.seriesTitle}</p>
          <h1 className="mt-3 font-heading text-5xl font-bold leading-tight text-rcm-navy">
            {devotional.title}
          </h1>
          <p className="data-font mt-4 text-sm text-rcm-fog">{devotional.date}</p>
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-lg border border-rcm-border bg-rcm-slate">
            <Image src={devotional.image.src} alt={devotional.image.alt} fill priority sizes="(min-width: 1024px) 800px, 100vw" className="object-cover" />
          </div>
          <blockquote className="scripture mt-10">
            &quot;{devotional.scripture}&quot;
            <footer className="mt-3 text-lg not-italic text-rcm-fog">
              {devotional.scriptureReference} {devotional.scriptureTranslation}
            </footer>
          </blockquote>
          <div className="mt-8 text-lg text-rcm-charcoal">
            <p>{devotional.reflection}</p>
          </div>
          <section className="mt-10 rounded-lg border border-rcm-border bg-white p-6">
            <h2 className="text-xl font-bold text-rcm-navy">Prayer</h2>
            <p className="mt-3 text-rcm-charcoal">{devotional.prayer}</p>
          </section>
          <div className="mt-8">
            <ShareToolbar title={devotional.title} url={url} />
          </div>
        </div>
      </article>
      <DonationCallout compact title="This devotional is free because partners sustain daily ministry." />
    </>
  );
}
