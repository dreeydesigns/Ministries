import type { Devotional, Event, Video } from "@/lib/types";
import { siteConfig } from "@/lib/site";

export function devotionalJsonLd(devotional: Devotional) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: devotional.title,
    datePublished: devotional.date,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    mainEntityOfPage: `${siteConfig.url}/devotional/${devotional.date}`,
  };
}

export function eventJsonLd(event: Event) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    startDate: event.datetime,
    eventAttendanceMode: event.isOnline
      ? "https://schema.org/OnlineEventAttendanceMode"
      : "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": event.isOnline ? "VirtualLocation" : "Place",
      name: event.location,
      url: event.isOnline ? `${siteConfig.url}/live` : undefined,
    },
    description: event.description,
    image: [event.image.src],
  };
}

export function videoJsonLd(video: Video) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: [video.thumbnail.src],
    uploadDate: video.publishedAt,
    duration: video.duration,
    embedUrl: video.embedUrl,
  };
}
