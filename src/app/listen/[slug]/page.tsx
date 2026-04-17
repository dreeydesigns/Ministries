import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AudioPlayer } from "@/components/media/audio-player";
import { DonationCallout } from "@/components/content/donation-callout";
import { ShareToolbar } from "@/components/content/share-toolbar";
import { getAudio, getAudioLibrary } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export async function generateStaticParams() {
  const items = await getAudioLibrary();
  return items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await getAudio(slug);
  return item ? { title: item.title, description: item.description } : {};
}

export default async function AudioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await getAudio(slug);
  if (!item) notFound();
  const url = `${siteConfig.url}/listen/${item.slug}`;

  return (
    <>
      <section className="section-shell py-16">
        <p className="eyebrow">{item.category}</p>
        <h1 className="mt-3 font-heading text-5xl font-bold text-rcm-navy">{item.title}</h1>
        <p className="mt-4 text-lg text-rcm-fog">
          {item.speaker} - {item.duration}
        </p>
        <div className="mt-8">
          <AudioPlayer src={item.audioUrl} title={item.title} />
        </div>
        <div className="mt-8">
          <ShareToolbar title={item.title} url={url} />
        </div>
        <article className="mt-10 rounded-lg border border-rcm-border bg-white p-6">
          <h2 className="font-heading text-3xl font-bold text-rcm-navy">Transcript</h2>
          <p className="mt-4 text-rcm-charcoal">{item.transcript}</p>
        </article>
      </section>
      <DonationCallout compact title="This audio is free because partners keep teaching accessible." />
    </>
  );
}
