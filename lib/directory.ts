// Percussion writers directory — data file.
// Director Fit Score: six criteria, each /5, helping directors
// find the right match for their program.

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
  featured?: boolean;
  /** Present only when 4+ criteria are evidenced. */
  score?: ScoreCriterion[];
  bestFor?: string;
  watchOutFor?: string;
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
    featured: true,
    bestFor:
      "A/Open/World indoor groups that want notation files and multiple difficulty levels of the same show.",
    watchOutFor:
      "One-season lease, copyright costs on top, and some shows carry a heavy sample load. Count the triggers before you commit.",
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
    levels: "A / Open / World indoor; Beg/Int–Int/Adv marching",
    region: "National",
    model: "Hybrid",
    offer:
      "Marching band and indoor percussion show packages by John Mapes, Ian Grom, and team, plus limited custom design. Product pages list price, difficulty, instrumentation, and what's included.",
    licensing:
      "Copyright permission required on shows using copyrighted material; stated per show. Who secures it is not publicly stated — confirm in writing.",
    featured: true,
    bestFor:
      "A/Open/World indoor groups and Beg/Int–Int/Adv marching bands that want both difficulty versions in hand, circuit exclusivity, and prices listed before the first email.",
    watchOutFor:
      "One-season use, no refunds, standard two-synth MainStage rig. Notation files and adjustments cost extra (amounts by inquiry); copyright publisher fees sit on top of the listed price.",
    score: [
      {
        name: "Fit to Your Band",
        question: "Can this be shaped around my kids and instruments?",
        score: 4,
        evidence:
          "Catalog plus limited custom, circuit exclusivity, reduced-winds parts made for your group. Notation files are a paid add-on.",
        sourceLabel: "Box Six FAQ",
        sourceUrl: "https://box-six.com/faq",
      },
      {
        name: "Difficulty Dial",
        question: "Can I turn difficulty up or down without rewriting it myself?",
        score: 4,
        evidence:
          "Buy the higher level and the lower-level parts are free. Marching in Int/Adv and Beg/Int, winds graded 2–5.",
        sourceLabel: "Box Six product pages",
        sourceUrl: "https://box-six.com",
      },
      {
        name: "Electronics Load",
        question: "What does this cost in gear, staff time, and show-day risk?",
        score: 3,
        evidence:
          "Two synths standard, MainStage files and click tracks included. No no-synth fallback publicly stated.",
        sourceLabel: "Box Six FAQ",
        sourceUrl: "https://box-six.com/faq",
      },
      {
        name: "Readability & Parts",
        question: "Can my staff teach from these parts without fixing them?",
        score: 4,
        evidence:
          "Perusal scores on request and an itemized package. No public sample parts — ask for the perusal.",
        sourceLabel: "Box Six FAQ",
        sourceUrl: "https://box-six.com/faq",
      },
      {
        name: "Support & Revisions",
        question: "What happens after I pay?",
        score: 3,
        evidence:
          "48-hour inquiry response, adjustments for a fee, payment plans. No published revision policy.",
        sourceLabel: "Box Six FAQ",
        sourceUrl: "https://box-six.com/faq",
      },
      {
        name: "Value & Price Transparency",
        question: "Do I know the real cost before a sales call?",
        score: 4,
        evidence:
          "Prices listed per show (indoor $1,100–$1,400 and marching $1,500–$1,800 examples), approximate copyright fees flagged per show. Notation and custom fees are inquire-only.",
        sourceLabel: "Box Six product pages",
        sourceUrl: "https://box-six.com",
      },
    ],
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
  },
];

export function entryScore(entry: DirectoryEntry): number | null {
  if (!entry.score || entry.score.length < 4) return null;
  return entry.score.reduce((sum, c) => sum + c.score, 0);
}

export function getEntry(slug: string): DirectoryEntry | undefined {
  return directoryEntries.find((e) => e.slug === slug);
}
