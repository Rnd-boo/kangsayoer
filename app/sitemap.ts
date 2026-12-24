import { PRODUCT_CATEGORIES, SITE_URL } from "@/lib/site";
import type { MetadataRoute } from "next";

// Update this date whenever you change page content.
// A fixed date avoids calling new Date() during the build (safer with cacheComponents).
const LAST_UPDATED = new Date("2026-12-24");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...PRODUCT_CATEGORIES.map(({ href }) => ({
      url: `${SITE_URL}${href}`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
