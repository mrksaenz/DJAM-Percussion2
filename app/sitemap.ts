import type { MetadataRoute } from "next";
import { insightCards } from "@/lib/content";

const BASE = "https://www.percussionwriting.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/from-first-draft-to-field`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE}/privacy`, changeFrequency: "yearly" as const, priority: 0.3 },
    ...insightCards.map((card) => ({
      url: `${BASE}/insights/${card.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
