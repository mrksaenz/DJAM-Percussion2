// Writers Worth Knowing — the research hub's data file.
//
// One entry per writer. The directory (/writers), feature pages
// (/writers/[slug]), homepage highlights, and sitemap all render from here.
//
// A writer starts as `confirmed: false` — listed in the directory as a
// writer we admire, with a link to their site, and nothing more: no
// feature date, no feature page, no sitemap entry. Only when a writer
// agrees to be featured do we set `confirmed: true`, add a `featureDate`,
// fill in the interview fields, and flip `status` to "published" — all in
// one small PR. We never announce a dated feature for someone who hasn't
// said yes.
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
  /** True only once the writer has agreed to be featured. */
  confirmed: boolean;
  /** ISO date the feature runs. Set only for confirmed writers. */
  featureDate?: string;
  status: "admired" | "published";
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

// Seeded Dec 2026 with Mark's four personal picks. All start unconfirmed:
// admired writers with site links, no dates, no feature pages, until each
// agrees to a feature and approves their draft.
export const writers: Writer[] = [
  {
    slug: "chris-romanowski",
    name: "Chris Romanowski",
    descriptor:
      "Percussion director, Hillgrove HS · arranger, designer and judge, formerly Atlanta CV",
    siteUrl: "https://www.hillgroveband.com/chris_romanowski",
    siteLabel: "hillgroveband.com",
    specialties: ["battery", "indoor", "full-ensemble"],
    region: "Georgia / Southeast",
    confirmed: false,
    status: "admired",
  },
  {
    slug: "bryan-harmsen",
    name: "Bryan Harmsen",
    descriptor: "Visaudio Designs",
    siteUrl: "https://visaud.io/",
    siteLabel: "visaud.io",
    specialties: ["front-ensemble", "indoor", "sound-design"],
    region: "Georgia / Southeast",
    confirmed: false,
    status: "admired",
  },
  {
    slug: "manny-maldonado",
    name: "Manny Maldonado",
    descriptor: "Founder & chief arranger, MJM Works",
    siteUrl: "https://www.mjmworks.com/team/Manny-Maldonado",
    siteLabel: "mjmworks.com",
    specialties: ["full-ensemble", "battery"],
    region: "Texas",
    confirmed: false,
    status: "admired",
  },
  {
    slug: "jim-casella",
    name: "Jim Casella",
    descriptor: "Composer & publisher · co-founder, Tapspace",
    siteUrl: "https://tapspace.com/artist/jim-casella/",
    siteLabel: "tapspace.com",
    specialties: ["publisher", "battery", "indoor"],
    region: "Oregon / Pacific Northwest",
    confirmed: false,
    status: "admired",
  },
];

export function getWriter(slug: string): Writer | undefined {
  return writers.find((writer) => writer.slug === slug);
}

/** Writers with a public feature page: agreed, dated, published. */
export function publishedWriters(): Writer[] {
  return writers.filter((w) => w.confirmed && w.status === "published");
}

export function formatFeatureDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
