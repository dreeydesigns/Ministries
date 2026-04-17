import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Revelation Christ Ministries",
    short_name: "RCM",
    description: "Free Gospel resources, devotionals, broadcasts, and partnership.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF8F2",
    theme_color: "#0B1F4A",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
