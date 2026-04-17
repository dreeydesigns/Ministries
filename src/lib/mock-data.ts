import type {
  Audio,
  Book,
  Campaign,
  Devotional,
  Event,
  MusicRelease,
  NewsPost,
  Partner,
  SiteSettings,
  Testimonial,
  Video,
} from "@/lib/types";

const image = (src: string, alt: string) => ({ src, alt });

export const siteSettings: SiteSettings = {
  isLive: false,
  liveTitle: "Friday Night Prayer and Teaching",
  liveStreamUrl: "https://www.youtube.com/embed/live_stream?channel=UC0000000000",
  backupStreamUrl: "https://youtube.com/@revelationchristministries/live",
  nextBroadcastAt: "2026-04-19T18:00:00+03:00",
  prayerRequestUrl: "/contact#prayer",
  donationCampaignSlug: "free-books-global",
};

export const campaigns: Campaign[] = [
  {
    id: "campaign-1",
    slug: "free-books-global",
    title: "Free Books Global Distribution",
    description:
      "Help print, translate, and distribute Gospel-centered books to readers who receive them without cost.",
    goal: 50000,
    currency: "USD",
    cause: "free-books",
  },
  {
    id: "campaign-2",
    slug: "broadcast-outreach",
    title: "Broadcast Outreach",
    description:
      "Support live teaching, worship, and prayer broadcasts for mobile-first audiences across Africa and the diaspora.",
    goal: 35000,
    currency: "USD",
    cause: "broadcasts",
  },
];

export const books: Book[] = [
  {
    id: "book-1",
    slug: "light-for-the-nations",
    title: "Light for the Nations",
    author: "Pastor Daniel M. Kariuki",
    description:
      "A practical call to live as witnesses of Christ in homes, cities, and nations.",
    cover: image(
      "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=900&q=80",
      "Open Bible on a wooden table in warm morning light"
    ),
    topics: ["Mission", "Discipleship", "Prayer"],
    language: "English",
    pdfUrl: "/downloads/light-for-the-nations.pdf",
    audioSlug: "light-for-the-nations-audio",
    featured: true,
    chapters: [
      {
        id: "book-1-ch-1",
        title: "The Gospel Without Walls",
        order: 1,
        excerpt:
          "The church does not become smaller when it goes digital. It becomes more available.",
      },
      {
        id: "book-1-ch-2",
        title: "A Witness in Every City",
        order: 2,
        excerpt:
          "The Spirit sends ordinary believers into ordinary places with extraordinary news.",
      },
      {
        id: "book-1-ch-3",
        title: "The Table of Grace",
        order: 3,
        excerpt:
          "Free access is not a strategy first. It is a testimony that grace has already paid the cost.",
      },
    ],
  },
  {
    id: "book-2",
    slug: "healing-for-the-heart",
    title: "Healing for the Heart",
    author: "Revelation Christ Ministries",
    description:
      "Gentle biblical reflections for people carrying grief, pressure, or spiritual weariness.",
    cover: image(
      "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=900&q=80",
      "Sunrise over a calm landscape"
    ),
    topics: ["Healing", "Hope", "Devotional"],
    language: "English",
    pdfUrl: "/downloads/healing-for-the-heart.pdf",
    featured: true,
    chapters: [
      {
        id: "book-2-ch-1",
        title: "God Is Near",
        order: 1,
        excerpt:
          "The presence of God is not proven by noise. Sometimes it arrives as quiet strength.",
      },
      {
        id: "book-2-ch-2",
        title: "Strength for Today",
        order: 2,
        excerpt:
          "Grace does not ask you to carry tomorrow before tomorrow comes.",
      },
    ],
  },
  {
    id: "book-3",
    slug: "prayer-that-stands",
    title: "Prayer That Stands",
    author: "Pastor Daniel M. Kariuki",
    description:
      "A clear guide to prayer that is rooted in scripture, patience, and trust.",
    cover: image(
      "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=900&q=80",
      "A person reading scripture in a quiet room"
    ),
    topics: ["Prayer", "Faith", "Formation"],
    language: "English",
    pdfUrl: "/downloads/prayer-that-stands.pdf",
    chapters: [
      {
        id: "book-3-ch-1",
        title: "Ask, Seek, Knock",
        order: 1,
        excerpt:
          "Prayer is not performance before God. It is dependence with confidence.",
      },
    ],
  },
];

export const audio: Audio[] = [
  {
    id: "audio-1",
    slug: "light-for-the-nations-audio",
    title: "Light for the Nations - Chapter One",
    speaker: "Pastor Daniel M. Kariuki",
    description:
      "An audio teaching on global witness, digital ministry, and the generosity that carries the Gospel.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "28:14",
    category: "Audiobook",
    tags: ["Mission", "Books", "Free Resources"],
    transcript:
      "The Gospel has never been limited to one room. Every generation has received tools for witness, and our generation must use them faithfully.",
    thumbnail: image(
      "https://images.unsplash.com/photo-1519682577862-22b62b24e493?auto=format&fit=crop&w=900&q=80",
      "Headphones beside an open notebook"
    ),
    relatedBookSlug: "light-for-the-nations",
    publishedAt: "2026-04-12",
  },
  {
    id: "audio-2",
    slug: "standing-in-prayer",
    title: "Standing in Prayer",
    speaker: "Prayer Team",
    description:
      "A teaching and guided prayer for believers seeking steadiness and courage.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "35:08",
    category: "Teaching",
    tags: ["Prayer", "Faith"],
    transcript:
      "Prayer forms the heart to trust God before the answer is visible.",
    thumbnail: image(
      "https://images.unsplash.com/photo-1517091071254-cc9b2ba7c48a?auto=format&fit=crop&w=900&q=80",
      "Hands folded in prayer over a Bible"
    ),
    publishedAt: "2026-04-09",
  },
];

export const videos: Video[] = [
  {
    id: "video-1",
    slug: "hope-for-every-home",
    title: "Hope for Every Home",
    speaker: "Pastor Daniel M. Kariuki",
    description:
      "A message on the Gospel reaching families through daily faithfulness, media, and prayer.",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: image(
      "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1200&q=80",
      "Congregation worshipping together"
    ),
    duration: "42:20",
    category: "Sermon",
    tags: ["Hope", "Family", "Mission"],
    publishedAt: "2026-04-10",
    captionsAvailable: true,
  },
  {
    id: "video-2",
    slug: "crusade-worship-night",
    title: "Crusade Worship Night",
    speaker: "RCM Worship",
    description:
      "A worship gathering recorded during an outreach evening with prayer for families and cities.",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: image(
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80",
      "Warm stage lights during a worship event"
    ),
    duration: "1:18:40",
    category: "Worship",
    tags: ["Worship", "Crusade", "Prayer"],
    publishedAt: "2026-03-28",
    captionsAvailable: true,
  },
];

export const music: MusicRelease[] = [
  {
    id: "music-1",
    slug: "songs-of-the-harvest",
    albumTitle: "Songs of the Harvest",
    artist: "RCM Worship",
    description:
      "Worship songs for prayer, devotion, and global mission gatherings.",
    coverArt: image(
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=900&q=80",
      "Worship musician playing guitar in soft light"
    ),
    category: "Album",
    tracks: [
      {
        title: "Carry the Light",
        duration: "4:38",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
      },
      {
        title: "Grace Has Found Us",
        duration: "5:12",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
      },
    ],
  },
];

export const devotionals: Devotional[] = [
  {
    id: "devo-1",
    date: "2026-04-17",
    slug: "2026-04-17",
    series: "communion",
    seriesTitle: "Communion Daily Devotional",
    title: "He Will Be With You",
    scripture:
      "I will not fail thee, nor forsake thee.",
    scriptureReference: "Joshua 1:5",
    scriptureTranslation: "KJV",
    reflection:
      "The promise of God's presence is not fragile. Joshua received it before the battle, before the river, before the people knew what obedience would require. The same Lord meets you before the demand of today. You do not need to manufacture courage from an empty place. Begin with the nearness of God, then take the next faithful step. His presence does not remove every assignment, but it steadies your heart inside it.",
    prayer:
      "Father, teach my heart to rest in Your presence before I measure the size of today's work. Amen.",
    image: image(
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
      "Morning light over a green valley"
    ),
    tags: ["Courage", "Presence", "Faith"],
  },
  {
    id: "devo-2",
    date: "2026-04-16",
    slug: "2026-04-16",
    series: "happy-eternity",
    seriesTitle: "Happy Eternity Today Daily Devotional",
    title: "Grace for Today's Portion",
    scripture:
      "Give us this day our daily bread.",
    scriptureReference: "Matthew 6:11",
    scriptureTranslation: "KJV",
    reflection:
      "Jesus teaches us to ask for today's bread, not a warehouse of anxious control. The Father knows what you need before you ask, yet He invites you to ask because dependence is part of love. Receive today's mercy. Do the next faithful thing. Let tomorrow remain in the hands that already hold it.",
    prayer:
      "Lord, give me contentment for today's portion and trust for tomorrow's provision. Amen.",
    image: image(
      "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1200&q=80",
      "Sunlight through trees"
    ),
    tags: ["Provision", "Trust", "Daily Bread"],
  },
  {
    id: "devo-3",
    date: "2026-04-15",
    slug: "2026-04-15",
    series: "women-of-god",
    seriesTitle: "Women of God the News Daily Devotional",
    title: "Strength Clothed in Mercy",
    scripture:
      "Strength and honour are her clothing; and she shall rejoice in time to come.",
    scriptureReference: "Proverbs 31:25",
    scriptureTranslation: "KJV",
    reflection:
      "The strength God gives is not hardness. It is courage held together by mercy. It is the ability to serve without disappearing, to lead without pride, and to hope without denying the cost of faithfulness. Today, receive strength as clothing from the Lord, not as pressure to prove yourself.",
    prayer:
      "Father, clothe me with strength, honour, and quiet joy for the work You have entrusted to me. Amen.",
    image: image(
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
      "Woman standing in gentle outdoor light"
    ),
    tags: ["Women", "Strength", "Mercy"],
  },
];

export const events: Event[] = [
  {
    id: "event-1",
    slug: "nairobi-healing-school",
    title: "Nairobi Healing School",
    datetime: "2026-05-10T10:00:00+03:00",
    location: "Nairobi, Kenya",
    description:
      "A day of teaching, worship, prayer, and free resource distribution for families and ministry leaders.",
    image: image(
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80",
      "People gathered at a conference event"
    ),
    registrationUrl: "/events/nairobi-healing-school#register",
    isOnline: false,
    hasLiveStream: true,
    campaignSlug: "broadcast-outreach",
  },
  {
    id: "event-2",
    slug: "global-prayer-stream",
    title: "Global Prayer Stream",
    datetime: "2026-05-24T19:00:00+03:00",
    location: "Online",
    description:
      "A live prayer gathering for partners, families, and viewers across time zones.",
    image: image(
      "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&w=1200&q=80",
      "Diverse group gathered around a table"
    ),
    registrationUrl: "/live",
    isOnline: true,
    hasLiveStream: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "testimony-1",
    firstName: "Amina",
    country: "Kenya",
    text:
      "I downloaded a free devotional during a difficult season and began reading it before work each morning. The teaching helped me pray with steadiness again, and I shared the link with my sisters.",
    image: image(
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=600&q=80",
      "Portrait of a smiling woman"
    ),
    date: "2026-03-20",
  },
  {
    id: "testimony-2",
    firstName: "Samuel",
    country: "United Kingdom",
    text:
      "The audio teachings became part of my commute. I started giving monthly because I wanted another family somewhere to receive the same resources without cost.",
    image: image(
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
      "Portrait of a man outdoors"
    ),
    date: "2026-02-14",
  },
];

export const partners: Partner[] = [
  {
    id: "partner-1",
    name: "RCM Book Distribution Team",
    description:
      "Volunteers and ministry workers coordinating free digital and print resource distribution.",
    link: "/partner",
    image: image(
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80",
      "Volunteers organizing books"
    ),
  },
];

export const newsPosts: NewsPost[] = [
  {
    id: "news-1",
    slug: "free-books-reach-new-readers",
    title: "Free books reach new readers across three regions",
    excerpt:
      "Partners helped distribute digital teaching resources through WhatsApp groups, email lists, and local ministry leaders.",
    category: "Impact Report",
    image: image(
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
      "Group studying together around a table"
    ),
    publishedAt: "2026-04-01",
  },
];
