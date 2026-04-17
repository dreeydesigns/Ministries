import {
  audio,
  books,
  campaigns,
  devotionals,
  events,
  music,
  newsPosts,
  partners,
  siteSettings,
  testimonials,
  videos,
} from "@/lib/mock-data";
import type { SearchResult } from "@/lib/types";
import { sanityClient } from "@/sanity/lib/client";
import { allContentQuery } from "@/sanity/lib/queries";

export const revalidate = 300;

export async function getHomeContent() {
  return {
    settings: siteSettings,
    featuredBooks: books.filter((book) => book.featured),
    latestDevotional: devotionals[0],
    latestAudio: audio.slice(0, 2),
    latestVideos: videos.slice(0, 2),
    upcomingEvents: events.slice(0, 2),
    campaigns,
    testimonials,
    newsPosts,
  };
}

export async function getBooks() {
  return books;
}

export async function getBook(slug: string) {
  return books.find((book) => book.slug === slug);
}

export async function getAudioLibrary() {
  return audio;
}

export async function getAudio(slug: string) {
  return audio.find((item) => item.slug === slug);
}

export async function getVideos() {
  return videos;
}

export async function getVideo(slug: string) {
  return videos.find((item) => item.slug === slug);
}

export async function getMusic() {
  return music;
}

export async function getDevotionals() {
  return devotionals;
}

export async function getDevotional(date: string) {
  return devotionals.find((item) => item.date === date || item.slug === date);
}

export async function getEvents() {
  return events;
}

export async function getEvent(slug: string) {
  return events.find((event) => event.slug === slug);
}

export async function getPartnerContent() {
  return { campaigns, testimonials, partners };
}

export async function getSiteSettings() {
  return siteSettings;
}

export async function searchContent(query: string, type?: string): Promise<SearchResult[]> {
  const normalized = query.trim().toLowerCase();
  const localResults = getLocalSearchResults().filter((result) => {
    const typeMatches = !type || type === "all" || result.type === type;
    const queryMatches =
      normalized.length === 0 ||
      [result.title, result.excerpt, ...result.tags]
        .join(" ")
        .toLowerCase()
        .includes(normalized);
    return typeMatches && queryMatches;
  });

  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return localResults;
  }

  try {
    const fetchWithParams = sanityClient.fetch as unknown as (
      query: string,
      params: Record<string, string>
    ) => Promise<SearchResult[]>;
    const sanityResults = await fetchWithParams(allContentQuery, {
      query: `*${normalized}*`,
    });
    return sanityResults.length ? sanityResults : localResults;
  } catch {
    return localResults;
  }
}

export function getLocalSearchResults(): SearchResult[] {
  return [
    ...books.map((book) => ({
      id: book.id,
      type: "book" as const,
      title: book.title,
      href: `/books/${book.slug}`,
      excerpt: book.description,
      image: book.cover,
      tags: book.topics,
    })),
    ...audio.map((item) => ({
      id: item.id,
      type: "audio" as const,
      title: item.title,
      href: `/listen/${item.slug}`,
      excerpt: item.description,
      image: item.thumbnail,
      tags: item.tags,
    })),
    ...videos.map((item) => ({
      id: item.id,
      type: "video" as const,
      title: item.title,
      href: `/watch/${item.slug}`,
      excerpt: item.description,
      image: item.thumbnail,
      tags: item.tags,
    })),
    ...devotionals.map((item) => ({
      id: item.id,
      type: "devotional" as const,
      title: item.title,
      href: `/devotional/${item.date}`,
      excerpt: item.reflection,
      image: item.image,
      tags: item.tags,
    })),
    ...events.map((event) => ({
      id: event.id,
      type: "event" as const,
      title: event.title,
      href: `/events/${event.slug}`,
      excerpt: event.description,
      image: event.image,
      tags: [event.location, event.isOnline ? "Online" : "In person"],
    })),
    ...newsPosts.map((post) => ({
      id: post.id,
      type: "article" as const,
      title: post.title,
      href: `/partner#stories`,
      excerpt: post.excerpt,
      image: post.image,
      tags: [post.category],
    })),
  ];
}
