import { groq } from "next-sanity";

export const allContentQuery = groq`[
  ...*[_type == "book" && title match $query]{
    "id": _id,
    "type": "book",
    title,
    "href": "/books/" + slug.current,
    "excerpt": description,
    "tags": topics
  },
  ...*[_type == "audio" && title match $query]{
    "id": _id,
    "type": "audio",
    title,
    "href": "/listen/" + slug.current,
    "excerpt": description,
    "tags": tags
  },
  ...*[_type == "video" && title match $query]{
    "id": _id,
    "type": "video",
    title,
    "href": "/watch/" + slug.current,
    "excerpt": description,
    "tags": tags
  },
  ...*[_type == "devotional" && title match $query]{
    "id": _id,
    "type": "devotional",
    title,
    "href": "/devotional/" + date,
    "excerpt": reflection,
    "tags": tags
  },
  ...*[_type == "event" && title match $query]{
    "id": _id,
    "type": "event",
    title,
    "href": "/events/" + slug.current,
    "excerpt": description,
    "tags": [location]
  },
  ...*[_type == "newsPost" && title match $query]{
    "id": _id,
    "type": "article",
    title,
    "href": "/partner#stories",
    "excerpt": excerpt,
    "tags": [category]
  }
]`;
