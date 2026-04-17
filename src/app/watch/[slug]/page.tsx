import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DonationCallout } from "@/components/content/donation-callout";
import { JsonLd } from "@/components/content/json-ld";
import { ShareToolbar } from "@/components/content/share-toolbar";
import { VideoEmbed } from "@/components/media/video-embed";
import { getVideo, getVideos } from "@/lib/content";
import { videoJsonLd } from "@/lib/seo/structured-data";
import { siteConfig } from "@/lib/site";

export async function generateStaticParams() {
  const items = await getVideos();
  return items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await getVideo(slug);
  return item ? { title: item.title, description: item.description } : {};
}

export default async function VideoDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await getVideo(slug);
  if (!item) notFound();
  const url = `${siteConfig.url}/watch/${item.slug}`;

  return (
    <>
      <JsonLd data={videoJsonLd(item)} />
      <section className="section-shell py-16">
        <p className="eyebrow">{item.category}</p>
        <h1 className="mt-3 font-heading text-5xl font-bold text-rcm-navy">{item.title}</h1>
        <p className="mt-4 text-lg text-rcm-fog">
          {item.speaker} - {item.duration}
        </p>
        <div className="mt-8">
          <VideoEmbed src={item.embedUrl} title={item.title} />
        </div>
        <div className="mt-8">
          <ShareToolbar title={item.title} url={url} />
        </div>
        <article className="mt-10 rounded-lg border border-rcm-border bg-white p-6">
          <h2 className="font-heading text-3xl font-bold text-rcm-navy">About this message</h2>
          <p className="mt-4 text-rcm-charcoal">{item.description}</p>
          <p className="mt-4 text-sm text-rcm-fog">
            Captions: {item.captionsAvailable ? "available" : "pending editorial upload"}
          </p>
        </article>
      </section>
      <DonationCallout compact title="This broadcast remains free because partners carry the work." />
    </>
  );
}
