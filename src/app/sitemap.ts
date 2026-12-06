import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: "2026-12-06",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
