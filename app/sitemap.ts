import type { MetadataRoute } from "next";
import { insightCards } from "@/lib/content";
import { directoryEntries } from "@/lib/directory";
import { learnGuides } from "@/lib/learn";
import { publishedWriters } from "@/lib/writers";

const BASE = "https://www.percussionwriting.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/writers`, changeFrequency: "weekly" as const, priority: 0.9 },
    ...publishedWriters().map((writer) => ({
      url: `${BASE}/writers/${writer.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${BASE}/directory`, changeFrequency: "weekly" as const, priority: 0.9 },
    ...directoryEntries.map((entry) => ({
      url: `${BASE}/directory/${entry.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${BASE}/learn`, changeFrequency: "monthly" as const, priority: 0.9 },
    ...learnGuides.map((guide) => ({
      url: `${BASE}/learn/${guide.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${BASE}/teachers`, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${BASE}/resources`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${BASE}/write-with-us`, changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${BASE}/about`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${BASE}/insights`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${BASE}/from-first-draft-to-field`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE}/privacy`, changeFrequency: "yearly" as const, priority: 0.3 },
    ...insightCards.map((card) => ({
      url: `${BASE}/insights/${card.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
