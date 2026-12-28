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
  /** Tile image from the writer's public website (hotlinked). Writers are
   * asked permission in outreach and can swap/remove it any time. */
  image?: string;
  imageSource?: string;
  /** CSS object-position for the tile crop, e.g. "center 15%" to keep a
   * face in frame when the source photo is portrait. */
  imagePosition?: string;
  /** Brand logo/mark from the writer's site, shown on a colored tile. */
  logo?: string;
  /** Tile header background (brand-ish color) behind logo/photo. */
  tileColor?: string;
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

// Seeded Dec 2026 with Mark's personal picks (mentors Romanowski and Ausdemore lead). All start unconfirmed:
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
    image: "https://www.hillgroveband.com/assets/06466/3b51cadb244e48105f3a7dfec221fa10",
    imageSource: "hillgroveband.com bio photo",
    imagePosition: "center 20%",
    tileColor: "#7a1f2b",
  },
  {
    slug: "jeff-ausdemore",
    name: "Jeff Ausdemore",
    descriptor:
      "Percussion arranger & educator · formerly Blue Knights arranger/caption head · Ausdemore Music",
    siteUrl: "https://ausdemore.com/",
    siteLabel: "ausdemore.com",
    specialties: ["battery", "full-ensemble"],
    region: "Texas / New Mexico",
    confirmed: false,
    status: "admired",
    image:
      "https://www.ausdemore.com/uploads/1/3/3/1/133187803/dsc00178_orig.jpg",
    imageSource: "ausdemore.com photo",
    imagePosition: "center 15%",
    tileColor: "#1d4e6b",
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
    image: "https://visaud.io/cdn/shop/files/wooden-table-with-wireless-earphones.jpg?v=1726066589&width=800",
    imageSource: "visaud.io homepage image",
    tileColor: "#0f766e",
    logo: "https://www.google.com/s2/favicons?domain=visaud.io&sz=256",
  },
  {
    slug: "manny-maldonado",
    name: "Manny Maldonado",
    descriptor: "Founder & chief arranger, MJM Works",
    siteUrl: "https://www.mjmworks.com/",
    siteLabel: "mjmworks.com",
    specialties: ["full-ensemble", "battery"],
    region: "Texas",
    confirmed: false,
    status: "admired",
    image: "https://www.mjmworks.com/img/bios/1.jpg",
    imageSource: "mjmworks.com bio photo",
    tileColor: "#b45309",
    logo: "https://www.mjmworks.com/apple-touch-icon.png",
  },
  {
    slug: "jim-casella",
    name: "Jim Casella",
    descriptor: "Composer & publisher · co-founder, Tapspace",
    siteUrl: "https://jimcasella.com/",
    siteLabel: "jimcasella.com",
    specialties: ["publisher", "battery", "indoor"],
    region: "Oregon / Pacific Northwest",
    confirmed: false,
    status: "admired",
    image: "https://images.squarespace-cdn.com/content/v1/537ec6e2e4b098977ffcee2d/1725899150402-HZM0OCLO5JPGMXWXEO2Z/Jim_Casella.jpg?format=800w",
    imageSource: "jimcasella.com photo",
    tileColor: "#111827",
    logo: "https://www.google.com/s2/favicons?domain=tapspace.com&sz=256",
  },
  {
    slug: "colin-mcnutt",
    name: "Colin McNutt",
    descriptor:
      "Director of Percussion, Boston Crusaders (2025 DCI World Champions)",
    siteUrl: "https://remo.com/profile/colin-mcnutt",
    siteLabel: "remo.com profile",
    specialties: ["battery", "full-ensemble"],
    region: "Massachusetts / Northeast",
    confirmed: false,
    status: "admired",
    tileColor: "#991b1b",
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

// Mark is part of these people, not a secret behind them (Dec 28, 2026):
// listed among the writers as maintainer/writer so visitors see everybody
// and find someone. He is never featured, dated, or scored on his own site.
export const maintainer = {
  name: "Mark Saenz",
  descriptor:
    "Maintainer of this site · percussion writer & educator, El Paso, Texas",
  region: "El Paso, Texas",
  specialties: ["battery", "front-ensemble"] as WriterSpecialty[],
  aboutHref: "/about",
  arrangingHref: "/write-with-us",
};
