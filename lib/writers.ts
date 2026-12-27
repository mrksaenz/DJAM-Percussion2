// Writers Worth Knowing — the research hub's data file.
//
// One entry per featured writer. The directory (/writers), feature pages
// (/writers/[slug]), homepage highlights, and sitemap all render from here.
// Publishing a feature = filling in the interview fields on an entry and
// flipping `status` to "published" in one small PR.
//
// Rules baked into the model:
// - No entry publishes without the writer approving the draft.
// - `siteUrl` is always the link the writer wants pointed at them.
// - Photo is optional and only used with permission; otherwise cards use a
//   text/monogram treatment. No AI imagery, ever.
// - No ranking or score fields — recognition, not a leaderboard.

export type WriterSpecialty =
  | "battery"
  | "front-ensemble"
  | "indoor"
  | "full-ensemble"
  | "publisher"
  | "sound-design";

export const specialtyLabels: Record<WriterSpecialty, string> = {
  battery: "Battery",
  "front-ensemble": "Front ensemble",
  indoor: "Indoor",
  "full-ensemble": "Full ensemble",
  publisher: "Publisher",
  "sound-design": "Sound design",
};

export interface Writer {
  slug: string;
  name: string;
  /** One-line descriptor, e.g. "Front ensemble arranger, Boston Crusaders". */
  descriptor: string;
  /** Where the writer wants the link pointed. */
  siteUrl: string;
  siteLabel: string;
  specialties: WriterSpecialty[];
  region: string;
  /** ISO date the feature runs (Thursday slot). */
  featureDate: string;
  status: "coming-soon" | "published";
  /** Optional; only with the writer's permission. */
  photo?: string;
  /** Mark's voice, 60–90 words. Filled when the feature is written. */
  whyWeFeature?: string;
  /** 100–150 words, from interview Q1 + verifiable credits. */
  theirSound?: string;
  listen?: { title: string; url: string; note: string };
  /** Interview Q2, their words, approved by them. */
  craftTip?: string;
  /** Interview Q3, their words. */
  offering?: string;
  /** Verifiable, writer-approved credits. */
  credits?: string[];
  /** Only what the writer approves for tagging. */
  socialTag?: string;
}

// Seeded Dec 2026 with Mark's four personal picks, in feature order.
// Entries stay "coming-soon" — with no interview content — until each
// writer answers the three questions and approves their draft.
export const writers: Writer[] = [
  {
    slug: "chris-romanowski",
    name: "Chris Romanowski",
    descriptor:
      "Percussion director, Hillgrove HS · Atlanta CV caption head/arranger",
    siteUrl: "https://www.hillgroveband.com/chris_romanowski",
    siteLabel: "hillgroveband.com",
    specialties: ["battery", "indoor", "full-ensemble"],
    region: "Georgia / Southeast",
    featureDate: "2027-01-28",
    status: "coming-soon",
  },
  {
    slug: "bryan-harmsen",
    name: "Bryan Harmsen",
    descriptor: "Visaudio Designs · front ensemble arranger & sound designer",
    siteUrl: "https://visaud.io/",
    siteLabel: "visaud.io",
    specialties: ["front-ensemble", "indoor", "sound-design"],
    region: "Georgia / Southeast",
    featureDate: "2027-02-11",
    status: "coming-soon",
  },
  {
    slug: "manny-maldonado",
    name: "Manny Maldonado",
    descriptor: "Founder & chief arranger, MJM Works",
    siteUrl: "https://www.mjmworks.com/team/Manny-Maldonado",
    siteLabel: "mjmworks.com",
    specialties: ["full-ensemble", "battery"],
    region: "Texas",
    featureDate: "2027-02-25",
    status: "coming-soon",
  },
  {
    slug: "jim-casella",
    name: "Jim Casella",
    descriptor: "Composer & publisher · co-founder, Tapspace",
    siteUrl: "https://tapspace.com/artist/jim-casella/",
    siteLabel: "tapspace.com",
    specialties: ["publisher", "battery", "indoor"],
    region: "Oregon / Pacific Northwest",
    featureDate: "2027-03-11",
    status: "coming-soon",
  },
];

export function getWriter(slug: string): Writer | undefined {
  return writers.find((writer) => writer.slug === slug);
}

export function formatFeatureDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
