import { defineArrayMember, defineField, defineType } from "sanity";

const seoFields = [
  defineField({ name: "metaTitle", title: "Meta title", type: "string" }),
  defineField({
    name: "metaDescription",
    title: "Meta description",
    type: "text",
    rows: 3,
  }),
  defineField({
    name: "ogImage",
    title: "Social preview image",
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Alt text",
        type: "string",
        validation: (Rule) => Rule.required(),
      }),
    ],
  }),
  defineField({ name: "canonicalUrl", title: "Canonical URL", type: "url" }),
];

const imageWithAlt = defineType({
  name: "imageWithAlt",
  title: "Image with alt text",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
  ],
});

const seo = defineType({
  name: "seo",
  title: "SEO and social preview",
  type: "object",
  fields: seoFields,
});

const chapter = defineType({
  name: "chapter",
  title: "Chapter",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "order", type: "number", validation: (Rule) => Rule.required().min(1) }),
    defineField({ name: "excerpt", type: "text", rows: 3 }),
    defineField({ name: "body", type: "array", of: [defineArrayMember({ type: "block" })] }),
    defineField({ name: "pdfUrl", title: "Chapter PDF URL", type: "url" }),
  ],
});

const book = defineType({
  name: "book",
  title: "Book",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "author", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "description", type: "text", rows: 4, validation: (Rule) => Rule.required() }),
    defineField({ name: "cover", type: "imageWithAlt", validation: (Rule) => Rule.required() }),
    defineField({ name: "topics", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "language", type: "string", initialValue: "English" }),
    defineField({ name: "pdfUrl", title: "PDF URL", type: "url" }),
    defineField({ name: "audioSlug", title: "Related audio slug", type: "string" }),
    defineField({ name: "featured", type: "boolean", initialValue: false }),
    defineField({ name: "status", type: "string", options: { list: ["draft", "review", "published"] }, initialValue: "draft" }),
    defineField({ name: "publishedAt", type: "datetime" }),
    defineField({ name: "chapters", type: "array", of: [defineArrayMember({ type: "chapter" })] }),
    defineField({ name: "seo", type: "seo" }),
  ],
});

const devotionalSeries = defineType({
  name: "devotionalSeries",
  title: "Devotional series",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "description", type: "text", rows: 3 }),
  ],
});

const devotional = defineType({
  name: "devotional",
  title: "Devotional",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "date", type: "date", validation: (Rule) => Rule.required() }),
    defineField({ name: "series", type: "reference", to: [{ type: "devotionalSeries" }], validation: (Rule) => Rule.required() }),
    defineField({ name: "scripture", type: "text", rows: 3, validation: (Rule) => Rule.required() }),
    defineField({ name: "scriptureReference", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "scriptureTranslation", type: "string", initialValue: "KJV", validation: (Rule) => Rule.required() }),
    defineField({ name: "reflection", type: "text", rows: 8, validation: (Rule) => Rule.required() }),
    defineField({ name: "prayer", type: "text", rows: 3, validation: (Rule) => Rule.required() }),
    defineField({ name: "image", type: "imageWithAlt" }),
    defineField({ name: "tags", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "status", type: "string", options: { list: ["draft", "review", "scheduled", "published"] }, initialValue: "draft" }),
    defineField({ name: "publishAt", type: "datetime" }),
    defineField({ name: "seo", type: "seo" }),
  ],
});

const audio = defineType({
  name: "audio",
  title: "Audio",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "speaker", type: "string" }),
    defineField({ name: "description", type: "text", rows: 4 }),
    defineField({ name: "audioUrl", type: "url", validation: (Rule) => Rule.required() }),
    defineField({ name: "downloadUrl", type: "url" }),
    defineField({ name: "duration", type: "string" }),
    defineField({ name: "category", type: "string" }),
    defineField({ name: "tags", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "transcript", type: "text", rows: 8 }),
    defineField({ name: "thumbnail", type: "imageWithAlt" }),
    defineField({ name: "publishedAt", type: "datetime" }),
    defineField({ name: "seo", type: "seo" }),
  ],
});

const video = defineType({
  name: "video",
  title: "Video",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "speaker", type: "string" }),
    defineField({ name: "description", type: "text", rows: 4 }),
    defineField({ name: "embedUrl", type: "url", validation: (Rule) => Rule.required() }),
    defineField({ name: "thumbnail", type: "imageWithAlt" }),
    defineField({ name: "duration", type: "string" }),
    defineField({ name: "category", type: "string" }),
    defineField({ name: "tags", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "captionsAvailable", type: "boolean", initialValue: false }),
    defineField({ name: "publishedAt", type: "datetime" }),
    defineField({ name: "seo", type: "seo" }),
  ],
});

const music = defineType({
  name: "music",
  title: "Music",
  type: "document",
  fields: [
    defineField({ name: "albumTitle", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "albumTitle" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "artist", type: "string" }),
    defineField({ name: "description", type: "text", rows: 4 }),
    defineField({ name: "coverArt", type: "imageWithAlt" }),
    defineField({ name: "category", type: "string" }),
    defineField({
      name: "tracks",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "string" }),
            defineField({ name: "duration", type: "string" }),
            defineField({ name: "audioUrl", type: "url" }),
          ],
        }),
      ],
    }),
  ],
});

const event = defineType({
  name: "event",
  title: "Event",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "datetime", type: "datetime", validation: (Rule) => Rule.required() }),
    defineField({ name: "location", type: "string" }),
    defineField({ name: "description", type: "text", rows: 5 }),
    defineField({ name: "image", type: "imageWithAlt" }),
    defineField({ name: "registrationUrl", type: "url" }),
    defineField({ name: "isOnline", type: "boolean", initialValue: false }),
    defineField({ name: "hasLiveStream", type: "boolean", initialValue: false }),
    defineField({ name: "seo", type: "seo" }),
  ],
});

const campaign = defineType({
  name: "campaign",
  title: "Campaign",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "description", type: "text", rows: 4 }),
    defineField({ name: "goal", type: "number" }),
    defineField({ name: "currency", type: "string", options: { list: ["USD", "GBP", "KES", "EUR", "CAD"] }, initialValue: "USD" }),
    defineField({ name: "cause", type: "string", options: { list: ["media-ministry", "free-books", "broadcasts", "crusades", "general"] } }),
  ],
});

const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "text", type: "text", rows: 5, validation: (Rule) => Rule.required() }),
    defineField({ name: "firstName", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "country", type: "string" }),
    defineField({ name: "image", type: "imageWithAlt" }),
    defineField({ name: "date", type: "date" }),
    defineField({ name: "approved", type: "boolean", initialValue: false }),
  ],
});

const partner = defineType({
  name: "partner",
  title: "Partner",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "description", type: "text", rows: 4 }),
    defineField({ name: "link", type: "url" }),
    defineField({ name: "image", type: "imageWithAlt" }),
  ],
});

const newsPost = defineType({
  name: "newsPost",
  title: "News post",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "excerpt", type: "text", rows: 3 }),
    defineField({ name: "body", type: "array", of: [defineArrayMember({ type: "block" })] }),
    defineField({ name: "category", type: "string" }),
    defineField({ name: "image", type: "imageWithAlt" }),
    defineField({ name: "publishedAt", type: "datetime" }),
    defineField({ name: "seo", type: "seo" }),
  ],
});

const navigationMenu = defineType({
  name: "navigationMenu",
  title: "Navigation menu",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({
      name: "items",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", type: "string" }),
            defineField({ name: "href", type: "string" }),
          ],
        }),
      ],
    }),
  ],
});

const homepageSection = defineType({
  name: "homepageSection",
  title: "Homepage section",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "sectionType", type: "string" }),
    defineField({ name: "order", type: "number" }),
    defineField({ name: "enabled", type: "boolean", initialValue: true }),
  ],
});

const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "isLive", type: "boolean", initialValue: false }),
    defineField({ name: "liveTitle", type: "string" }),
    defineField({ name: "liveStreamUrl", type: "url" }),
    defineField({ name: "backupStreamUrl", type: "url" }),
    defineField({ name: "nextBroadcastAt", type: "datetime" }),
    defineField({ name: "prayerRequestUrl", type: "string", initialValue: "/contact#prayer" }),
    defineField({ name: "donationCampaignSlug", type: "string" }),
    defineField({ name: "homepageOrder", type: "array", of: [defineArrayMember({ type: "reference", to: [{ type: "homepageSection" }] })] }),
  ],
});

export const schemaTypes = [
  imageWithAlt,
  seo,
  chapter,
  book,
  audio,
  video,
  music,
  devotionalSeries,
  devotional,
  event,
  campaign,
  testimonial,
  partner,
  newsPost,
  siteSettings,
  navigationMenu,
  homepageSection,
];
