import type { MetadataRoute } from "next";
import { company } from "@/lib/data/company";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: company.siteUrl,
      lastModified: "2026-11-22",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
