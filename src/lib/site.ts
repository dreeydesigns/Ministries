export const siteConfig = {
  name: "Revelation Christ Ministries",
  shortName: "RCM",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://revelationchristministries.org",
  description:
    "A global Christian media hub offering free books, devotionals, live broadcasts, worship, events, prayer, and partnership.",
  mission:
    "To carry the light of the Gospel to every corner of the earth through excellent media, generous partnership, and technology that removes barriers to truth.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Devotionals", href: "/devotional" },
    { label: "Books", href: "/books" },
    { label: "Listen", href: "/listen" },
    { label: "Watch", href: "/watch" },
    { label: "Music", href: "/music" },
    { label: "Events", href: "/events" },
    { label: "Partner", href: "/partner" },
    { label: "About", href: "/about" },
  ],
  socials: [
    { label: "YouTube", href: "https://youtube.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "X", href: "https://x.com" },
  ],
};

export const devotionalSeries = [
  {
    id: "communion",
    title: "Communion Daily Devotional",
    description: "Morning reflections centered on abiding in Christ.",
  },
  {
    id: "happy-eternity",
    title: "Happy Eternity Today Daily Devotional",
    description: "Daily hope for believers living with eternity in view.",
  },
  {
    id: "women-of-god",
    title: "Women of God the News Daily Devotional",
    description: "Encouragement for women walking in faith, courage, and grace.",
  },
] as const;

export const donationPresets = [
  {
    amount: 10,
    impact: "Provides a free teaching to 20 people.",
  },
  {
    amount: 25,
    impact: "Ships a free book to 10 families.",
  },
  {
    amount: 50,
    impact: "Funds a local broadcast in a new city.",
  },
  {
    amount: 100,
    impact: "Sponsors a full crusade resource pack.",
  },
  {
    amount: 250,
    impact: "Enables a month of devotional emails for 1,000 subscribers.",
  },
];
