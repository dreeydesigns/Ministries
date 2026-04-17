"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { getLocalSearchResults } from "@/lib/content";
import type { ContentType } from "@/lib/types";

const filters: ("all" | ContentType)[] = [
  "all",
  "book",
  "audio",
  "video",
  "devotional",
  "music",
  "event",
  "article",
];

export function SearchInterface() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const results = useMemo(() => {
    const normalized = query.toLowerCase().trim();
    return getLocalSearchResults().filter((result) => {
      const typeMatches = filter === "all" || result.type === filter;
      const queryMatches =
        normalized.length === 0 ||
        [result.title, result.excerpt, ...result.tags]
          .join(" ")
          .toLowerCase()
          .includes(normalized);
      return typeMatches && queryMatches;
    });
  }, [filter, query]);

  return (
    <div className="grid gap-8">
      <div className="rounded-lg border border-rcm-border bg-white p-5">
        <label className="grid gap-2 font-semibold text-rcm-navy">
          Search free resources
          <span className="relative">
            <Search className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-rcm-fog" aria-hidden />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search books, devotionals, audio, video, events"
              className="h-12 pl-11"
            />
          </span>
        </label>
        <div className="mt-4 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full border px-3 py-1 text-sm font-semibold capitalize ${
                filter === item
                  ? "border-rcm-gold bg-rcm-ivory text-rcm-navy"
                  : "border-rcm-border bg-white text-rcm-fog"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {results.length ? (
        <div className="grid gap-4">
          {results.map((result) => (
            <Link
              href={result.href}
              key={result.id}
              className="grid gap-4 rounded-lg border border-rcm-border bg-white p-4 transition hover:border-rcm-gold md:grid-cols-[140px_1fr]"
            >
              {result.image ? (
                <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-rcm-slate">
                  <Image src={result.image.src} alt={result.image.alt} fill sizes="140px" className="object-cover" />
                </div>
              ) : null}
              <div>
                <Badge className="rounded-md bg-rcm-ivory text-rcm-navy capitalize">
                  {result.type}
                </Badge>
                <h2 className="mt-3 text-xl font-bold text-rcm-navy">{result.title}</h2>
                <p className="mt-2 text-sm text-rcm-fog">{result.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-rcm-border bg-white p-8 text-center">
          <h2 className="font-heading text-2xl font-bold text-rcm-navy">No results yet</h2>
          <p className="mt-3 text-rcm-fog">
            Try books, prayer, hope, live, or devotionals. You can also start
            with today&apos;s devotional or the featured free books.
          </p>
        </div>
      )}
    </div>
  );
}
