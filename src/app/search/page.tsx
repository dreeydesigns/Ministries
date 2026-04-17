import type { Metadata } from "next";
import { SearchInterface } from "@/components/content/search-interface";
import { SectionHeading } from "@/components/content/section-heading";

export const metadata: Metadata = {
  title: "Search",
  description: "Search RCM books, audio, video, devotionals, music, events, and articles.",
};

export default function SearchPage() {
  return (
    <section className="section-shell py-16">
      <SectionHeading
        eyebrow="Search"
        title="Find free resources quickly"
        description="Filter by content type and continue the journey even when no result matches."
      />
      <div className="mt-10">
        <SearchInterface />
      </div>
    </section>
  );
}
