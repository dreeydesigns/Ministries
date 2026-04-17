import type { MetadataRoute } from "next";
import { getAudioLibrary, getBooks, getDevotionals, getEvents, getVideos } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [books, audio, videos, devotionals, events] = await Promise.all([
    getBooks(),
    getAudioLibrary(),
    getVideos(),
    getDevotionals(),
    getEvents(),
  ]);

  const staticRoutes = [
    "",
    "/books",
    "/listen",
    "/watch",
    "/music",
    "/devotional",
    "/live",
    "/events",
    "/give",
    "/partner",
    "/about",
    "/contact",
    "/search",
    "/privacy",
    "/terms",
    "/donation-policy",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.url}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    ...books.map((book) => ({
      url: `${siteConfig.url}/books/${book.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...audio.map((item) => ({
      url: `${siteConfig.url}/listen/${item.slug}`,
      lastModified: new Date(item.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...videos.map((item) => ({
      url: `${siteConfig.url}/watch/${item.slug}`,
      lastModified: new Date(item.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...devotionals.map((item) => ({
      url: `${siteConfig.url}/devotional/${item.date}`,
      lastModified: new Date(item.date),
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
    ...events.map((event) => ({
      url: `${siteConfig.url}/events/${event.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
