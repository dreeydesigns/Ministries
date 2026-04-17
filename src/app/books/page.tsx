import type { Metadata } from "next";
import { ResourceCard } from "@/components/content/resource-card";
import { SectionHeading } from "@/components/content/section-heading";
import { DonationCallout } from "@/components/content/donation-callout";
import { getBooks } from "@/lib/content";

export const metadata: Metadata = {
  title: "Free Books Library",
  description: "Read, download, and share free Gospel-centered books from RCM.",
};

export default async function BooksPage() {
  const books = await getBooks();

  return (
    <>
      <section className="section-shell py-16">
        <SectionHeading
          eyebrow="Free books"
          title="A digital library for the nations"
          description="Every book is available without registration or donation threshold. Partnership makes this possible."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => (
            <ResourceCard
              key={book.id}
              href={`/books/${book.slug}`}
              image={book.cover}
              type={book.language}
              title={book.title}
              description={book.description}
              meta={`${book.chapters.length} chapters - ${book.topics.join(", ")}`}
            />
          ))}
        </div>
      </section>
      <DonationCallout compact />
    </>
  );
}
