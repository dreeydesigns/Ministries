import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Download, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DonationCallout } from "@/components/content/donation-callout";
import { ShareToolbar } from "@/components/content/share-toolbar";
import { getBook, getBooks } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export async function generateStaticParams() {
  const books = await getBooks();
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = await getBook(slug);
  if (!book) return {};
  return {
    title: book.seo?.metaTitle || book.title,
    description: book.seo?.metaDescription || book.description,
  };
}

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = await getBook(slug);
  if (!book) notFound();
  const url = `${siteConfig.url}/books/${book.slug}`;

  return (
    <>
      <section className="section-shell grid gap-10 py-16 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-rcm-border bg-rcm-slate">
            <Image src={book.cover.src} alt={book.cover.alt} fill priority sizes="(min-width: 1024px) 36vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div>
          <p className="eyebrow">Free book</p>
          <h1 className="mt-3 font-heading text-5xl font-bold leading-tight text-rcm-navy">
            {book.title}
          </h1>
          <p className="mt-4 text-lg text-rcm-fog">By {book.author}</p>
          <p className="mt-6 text-lg text-rcm-charcoal">{book.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {book.pdfUrl ? (
              <Button asChild className="h-12 bg-rcm-gold font-bold text-rcm-navy hover:bg-rcm-gold-lt">
                <a href={book.pdfUrl}>
                  <Download className="size-4" aria-hidden />
                  Download PDF
                </a>
              </Button>
            ) : null}
            {book.audioSlug ? (
              <Button asChild variant="outline" className="h-12">
                <Link href={`/listen/${book.audioSlug}`}>
                  <Headphones className="size-4" aria-hidden />
                  Listen
                </Link>
              </Button>
            ) : null}
          </div>
          <div className="mt-8">
            <ShareToolbar title={book.title} url={url} />
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="section-shell">
          <h2 className="font-heading text-3xl font-bold text-rcm-navy">
            Read chapter by chapter
          </h2>
          <div className="mt-8 grid gap-4">
            {book.chapters.map((chapter) => (
              <article key={chapter.id} className="rounded-lg border border-rcm-border bg-rcm-ivory p-5">
                <p className="data-font text-sm text-rcm-gold">Chapter {chapter.order}</p>
                <h3 className="mt-2 text-2xl font-bold text-rcm-navy">{chapter.title}</h3>
                <p className="mt-3 text-rcm-fog">{chapter.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <DonationCallout compact title="Partner to help us distribute more free books." />
    </>
  );
}
