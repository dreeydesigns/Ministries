export type ContentType =
  | "book"
  | "audio"
  | "video"
  | "music"
  | "devotional"
  | "event"
  | "article";

export type SeoFields = {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: string;
  canonicalUrl?: string;
};

export type ImageAsset = {
  src: string;
  alt: string;
};

export type Chapter = {
  id: string;
  title: string;
  order: number;
  excerpt: string;
  pdfUrl?: string;
};

export type Book = {
  id: string;
  slug: string;
  title: string;
  author: string;
  description: string;
  cover: ImageAsset;
  topics: string[];
  language: string;
  pdfUrl?: string;
  audioSlug?: string;
  featured?: boolean;
  chapters: Chapter[];
  seo?: SeoFields;
};

export type Audio = {
  id: string;
  slug: string;
  title: string;
  speaker: string;
  description: string;
  audioUrl: string;
  duration: string;
  category: string;
  tags: string[];
  transcript: string;
  thumbnail: ImageAsset;
  relatedBookSlug?: string;
  publishedAt: string;
  seo?: SeoFields;
};

export type Video = {
  id: string;
  slug: string;
  title: string;
  speaker: string;
  description: string;
  embedUrl: string;
  thumbnail: ImageAsset;
  duration: string;
  category: string;
  tags: string[];
  publishedAt: string;
  captionsAvailable: boolean;
  seo?: SeoFields;
};

export type MusicTrack = {
  title: string;
  duration: string;
  audioUrl: string;
};

export type MusicRelease = {
  id: string;
  slug: string;
  albumTitle: string;
  artist: string;
  description: string;
  coverArt: ImageAsset;
  tracks: MusicTrack[];
  category: string;
};

export type DevotionalSeries =
  | "communion"
  | "happy-eternity"
  | "women-of-god";

export type Devotional = {
  id: string;
  date: string;
  slug: string;
  series: DevotionalSeries;
  seriesTitle: string;
  title: string;
  scripture: string;
  scriptureReference: string;
  scriptureTranslation: string;
  reflection: string;
  prayer: string;
  image: ImageAsset;
  tags: string[];
  seo?: SeoFields;
};

export type Event = {
  id: string;
  slug: string;
  title: string;
  datetime: string;
  location: string;
  description: string;
  image: ImageAsset;
  registrationUrl?: string;
  isOnline: boolean;
  hasLiveStream: boolean;
  campaignSlug?: string;
};

export type Campaign = {
  id: string;
  slug: string;
  title: string;
  description: string;
  goal: number;
  currency: DonationCurrency;
  cause: DonationCause;
};

export type Testimonial = {
  id: string;
  text: string;
  firstName: string;
  country: string;
  image: ImageAsset;
  date: string;
};

export type Partner = {
  id: string;
  name: string;
  description: string;
  link: string;
  image: ImageAsset;
};

export type NewsPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: ImageAsset;
  publishedAt: string;
};

export type SiteSettings = {
  isLive: boolean;
  liveTitle: string;
  liveStreamUrl: string;
  backupStreamUrl: string;
  nextBroadcastAt: string;
  prayerRequestUrl: string;
  donationCampaignSlug: string;
};

export type DonationCurrency = "USD" | "GBP" | "KES" | "EUR" | "CAD";
export type DonationFrequency = "once" | "monthly";
export type DonationCause =
  | "media-ministry"
  | "free-books"
  | "broadcasts"
  | "crusades"
  | "general";
export type DonationProvider = "stripe" | "paypal" | "mpesa";

export type SearchResult = {
  id: string;
  type: ContentType;
  title: string;
  href: string;
  excerpt: string;
  image?: ImageAsset;
  tags: string[];
};
