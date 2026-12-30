// Percussion writers directory — data file.
//
// Directory = everyone, factual. /writers features = curated recognition.
// Entries start "profile only" until public evidence covers 4 of 6
// Director Fit Score criteria. The score measures fit and buying
// transparency from cited evidence — never artistic talent, never an
// invented rating. Testimonials are labeled curated and can't make a 5.
// Mark's own service is never scored. Weekly featured entries are one
// small PR each: fill `score`, `bestFor`, `watchOutFor`, update
// `lastChecked`.

export type DirectoryType =
  | "Show company"
  | "Custom writer"
  | "Publisher"
  | "Sound design";

export type DirectoryModel = "Custom" | "Catalog-leased" | "Published" | "Hybrid";

export interface ScoreCriterion {
  name: string;
  question: string;
  score: number; // /5, from cited evidence only
  evidence: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface DirectoryEntry {
  slug: string;
  name: string;
  siteUrl: string;
  siteLabel: string;
  type: DirectoryType;
  specialties: string[];
  levels: string;
  region: string;
  model: DirectoryModel;
  /** Two lines, plain. */
  offer: string;
  licensing: string;
  relationship: string;
  lastChecked: string;
  featured?: boolean;
  /** Present only when 4+ criteria are evidenced. */
  score?: ScoreCriterion[];
  evidenceStrength?: "strong" | "moderate" | "limited";
  bestFor?: string;
  watchOutFor?: string;
  /** Labeled company-published testimonials only. */
  directorsSay?: string;
}

export const directoryEntries: DirectoryEntry[] = [
  {
    slug: "visaudio-designs",
    name: "Visaudio Designs",
    siteUrl: "https://visaud.io",
    siteLabel: "visaud.io",
    type: "Show company",
    specialties: ["Indoor", "Front ensemble", "Electronics", "Full percussion"],
    levels: "A / Open / World",
    region: "National",
    model: "Hybrid",
    offer:
      "Indoor percussion and marching shows, leased by season, plus custom design. Notation files come standard, so you can tweak the book to your kids.",
    licensing:
      "Director secures copyright permissions (Tresóna or ClicknClear) before a restricted show is leased. Lease is one season, not ownership.",
    relationship:
      "Bryan Harmsen is a writer Mark admires and has invited to be featured here. No money changes hands — just respect for good work.",
    lastChecked: "Dec 27, 2026",
    featured: true,
    evidenceStrength: "moderate",
    bestFor:
      "A/Open/World indoor groups that want notation files and multiple difficulty levels of the same show.",
    watchOutFor:
      "One-season lease, copyright costs on top, and some shows carry a heavy sample load. Count the triggers before you commit.",
    directorsSay:
      "We haven't found independent director reviews yet. Testimonials on a company site are their happiest customers talking, so we enjoy them but don't score from them.",
    score: [
      {
        name: "Fit to Your Band",
        question: "Can this be shaped around my kids and instruments?",
        score: 5,
        evidence:
          "Notation files standard on every show, multiple levels of the same show, edits offered, custom design available, circuit/regional exclusivity.",
        sourceLabel: "Visaudio FAQ",
        sourceUrl: "https://visaud.io/pages/frequently-asked-questions",
      },
      {
        name: "Difficulty Dial",
        question: "Can I turn difficulty up or down without rewriting it myself?",
        score: 5,
        evidence:
          "Access to multiple levels of the same show, plus Sibelius/MusicXML files to modify and tweak for your specific ensemble.",
        sourceLabel: "Visaudio FAQ",
        sourceUrl: "https://visaud.io/pages/frequently-asked-questions",
      },
      {
        name: "Electronics Load",
        question: "What does this cost in gear, staff time, and show-day risk?",
        score: 3,
        evidence:
          "Load is real and stated up front: one show warns of 125–200 samples and says sampling experience or gear 'are a must.' MainStage concert included; playback via MainStage, Ableton, SP-404, or iPad.",
        sourceLabel: "The Last Goodbye product page",
        sourceUrl:
          "https://visaud.io/collections/indoor-percussion-shows/products/last-goodbye",
      },
      {
        name: "Readability & Parts",
        question: "Can my staff teach from these parts without fixing them?",
        score: 4,
        evidence:
          "Perusal scores for most shows on request, score/part PDFs and notation files included in the package. No public sample parts to judge stickings — ask for the perusal.",
        sourceLabel: "Visaudio FAQ + product pages",
        sourceUrl: "https://visaud.io/pages/frequently-asked-questions",
      },
      {
        name: "Support & Revisions",
        question: "What happens after I pay?",
        score: 3,
        evidence:
          "Edits offered (fees/turnaround by contact), two-week holds until Nov 1, digital delivery on invoice or PO. No published revision policy — ask before you sign.",
        sourceLabel: "Visaudio FAQ",
        sourceUrl: "https://visaud.io/pages/frequently-asked-questions",
      },
      {
        name: "Value & Price Transparency",
        question: "Do I know the real cost before a sales call?",
        score: 4,
        evidence:
          "Show prices listed on product pages (example: $750 across A/Open/World), lease terms and exclusivity spelled out. Copyright permission costs are extra and on you.",
        sourceLabel: "The Last Goodbye product page",
        sourceUrl:
          "https://visaud.io/collections/indoor-percussion-shows/products/last-goodbye",
      },
    ],
  },
  {
    slug: "box-six",
    name: "Box Six",
    siteUrl: "https://box-six.com",
    siteLabel: "box-six.com",
    type: "Show company",
    specialties: ["Full percussion", "Indoor", "Electronics"],
    levels: "All",
    region: "National",
    model: "Catalog-leased",
    offer:
      "Marching band and indoor percussion show packages by John Mapes, Ian Grom, and team. Product pages list price, difficulty, instrumentation, and what's included.",
    licensing: "Copyright permission required on shows using copyrighted material; stated per show.",
    relationship: "Mapes & Grom are on Mark's Writers Worth Knowing list — writers he admires.",
    lastChecked: "Dec 27, 2026",
  },
  {
    slug: "tapspace",
    name: "Tapspace",
    siteUrl: "https://www.tapspace.com",
    siteLabel: "tapspace.com",
    type: "Publisher",
    specialties: ["Full percussion", "Front ensemble", "Battery"],
    levels: "All",
    region: "National",
    model: "Published",
    offer:
      "Percussion sheet music publisher and home of Virtual Drumline. Not a show catalog — published literature with real editorial reviews.",
    licensing: "Published music; standard print/digital terms per title.",
    relationship: "Co-founded by Jim Casella, a writer Mark admires.",
    lastChecked: "Dec 27, 2026",
  },
  {
    slug: "mjm-works",
    name: "MJM Works",
    siteUrl: "https://www.mjmworks.com/",
    siteLabel: "mjmworks.com",
    type: "Show company",
    specialties: ["Full percussion", "Electronics"],
    levels: "All",
    region: "TX / National",
    model: "Hybrid",
    offer:
      "Manny Maldonado's team: catalog of marching shows plus custom writing, drill, guard, and coordination. Arrangements start at $850 per their site.",
    licensing: "They secure copyright clearance; third-party fees may apply.",
    relationship: "Manny Maldonado is a writer Mark admires.",
    lastChecked: "Dec 27, 2026",
  },
  {
    slug: "synced-up-designs",
    name: "Synced Up Designs",
    siteUrl: "https://syncedupdesigns.com/collections/indoor-percussion-music",
    siteLabel: "syncedupdesigns.com",
    type: "Show company",
    specialties: ["Indoor", "Full percussion", "Electronics"],
    levels: "A / Open / World",
    region: "National",
    model: "Hybrid",
    offer:
      "Indoor percussion and marching design out of Nashville, Shane Gwaltney's shop. One-stop design with testimonial-rich support claims.",
    licensing: "Ask them about licensing — we couldn't find it spelled out on their site yet.",
    relationship: "No connection — just a shop we think directors should know.",
    lastChecked: "Dec 27, 2026",
  },
  {
    slug: "row-loff",
    name: "Row-Loff Productions",
    siteUrl: "https://rowloff.com/product-category/marching-features/",
    siteLabel: "rowloff.com",
    type: "Publisher",
    specialties: ["Battery", "Indoor", "Full percussion"],
    levels: "Developing / A / Open",
    region: "National",
    model: "Published",
    offer:
      "Long-running percussion publisher: hundreds of marching features and indoor shows at school-friendly prices, levels and instrumentation listed.",
    licensing: "Published music; standard terms per title.",
    relationship: "No connection — just a shop we think directors should know.",
    lastChecked: "Dec 27, 2026",
  },
  {
    slug: "gpg-music",
    name: "GPG Music",
    siteUrl: "https://www.gpgmusic.com/marching-band/aqua/",
    siteLabel: "gpgmusic.com",
    type: "Show company",
    specialties: ["Full percussion", "Electronics"],
    levels: "Developing / A",
    region: "National",
    model: "Catalog-leased",
    offer:
      "Marching shows with an 'Excellence for Smaller Bands' line — written for limited instrumentation, prices and inclusions listed per show.",
    licensing: "Site-based exclusivity included; copyright terms per show.",
    relationship: "No connection — just a shop we think directors should know.",
    lastChecked: "Dec 27, 2026",
  },
  {
    slug: "standridge-grand-mesa",
    name: "Randall Standridge / Grand Mesa Marching",
    siteUrl: "https://www.randallstandridge.com/",
    siteLabel: "randallstandridge.com",
    type: "Show company",
    specialties: ["Full percussion"],
    levels: "Developing / A",
    region: "National",
    model: "Catalog-leased",
    offer:
      "Grand Mesa Marching is Randall Standridge Music's marching division, aimed at developing bands with educational writing.",
    licensing: "Licensing costs disclosed on show pages; verify per show.",
    relationship: "No connection — just a shop we think directors should know.",
    lastChecked: "Dec 27, 2026",
  },
  {
    slug: "jeff-chambers-music",
    name: "Jeff Chambers Music",
    siteUrl: "https://jeffchambersmusic.net/marching-band/",
    siteLabel: "jeffchambersmusic.net",
    type: "Show company",
    specialties: ["Full percussion", "Indoor", "Electronics"],
    levels: "All",
    region: "National",
    model: "Catalog-leased",
    offer:
      "Big catalog — 200+ marching shows, prices and difficulty listed, notation files included so you can customize parts.",
    licensing: "Approximate licensing shown in catalog; director obtains required rights.",
    relationship: "No connection — just a shop we think directors should know.",
    lastChecked: "Dec 27, 2026",
  },
  {
    slug: "fannin-musical-productions",
    name: "Fannin Musical Productions",
    siteUrl: "https://fanninmusic.com/about-us/",
    siteLabel: "fanninmusic.com",
    type: "Show company",
    specialties: ["Full percussion", "Indoor"],
    levels: "Developing / A",
    region: "National",
    model: "Hybrid",
    offer:
      "John Fannin's shop: marching and indoor design with a budget/small-band focus (F.I.R.E. series) and a deep staff roster.",
    licensing: "Ask them about licensing — we couldn't find it spelled out on their site yet.",
    relationship: "No connection — just a shop we think directors should know.",
    lastChecked: "Dec 27, 2026",
  },
];

export function entryScore(entry: DirectoryEntry): number | null {
  if (!entry.score || entry.score.length < 4) return null;
  return entry.score.reduce((sum, c) => sum + c.score, 0);
}

export function getEntry(slug: string): DirectoryEntry | undefined {
  return directoryEntries.find((e) => e.slug === slug);
}
