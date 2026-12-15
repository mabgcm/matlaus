import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.matlaus.com",
      lastModified: new Date("2026-12-15"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://www.matlaus.com/blog/building-a-professional-presence-online",
      lastModified: new Date("2026-12-15"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
