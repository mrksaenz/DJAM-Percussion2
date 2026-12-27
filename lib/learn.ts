// Learn — guides for band directors on what to look for in great
// percussion books, from a pedagogical standpoint and a design standpoint.
// One entry per guide; /learn and /learn/[slug] render from here, and the
// Monday educational Facebook posts draw from the same material.

export interface LearnGuide {
  slug: string;
  title: string;
  /** "Pedagogy" = does it teach? "Design" = does it serve the show? */
  lens: "Pedagogy" | "Design";
  description: string;
  /** Section heading + paragraphs. */
  sections: { heading: string; paragraphs: string[] }[];
  /** Quick checklist directors can use while reading a score. */
  checklist: string[];
}

export const learnGuides: LearnGuide[] = [
  {
    slug: "difficulty-that-teaches",
    title: "Difficulty That Teaches: Reading a Book for Skill Progression",
    lens: "Pedagogy",
    description:
      "How to tell whether a percussion book builds your students' skills across a season — sticking logic, part independence, and demand that grows instead of ambushing.",
    sections: [
      {
        heading: "Start with the sticking",
        paragraphs: [
          "Sticking is where pedagogy hides. A well-written book teaches hand-to-hand fluency on purpose: lead-hand changes are prepared, accents fall where the sticking makes them speak, and the same rhythmic idea returns later in the season with one new layer added. When you read a score, trace one motif from the opener to the closer. If it develops, the writer is teaching. If every hard moment is a brand-new trick, the book is an obstacle course, not a curriculum.",
          "Watch for sticking that only works at one tempo, or patterns that force awkward crossovers with no musical payoff. Students can learn almost anything with enough reps — the question is whether the reps are building transferable skill or just survival.",
        ],
      },
      {
        heading: "Independence should be earned in layers",
        paragraphs: [
          "Great books layer independence gradually: unison rhythms first, then simple hocketing between sections, then true counterpoint once the ensemble pulse is internalized. Check the first thirty seconds of each movement. If the bass line, tenors, and front ensemble are all independent before the group has established time together, rehearsals will be spent assembling instead of refining.",
          "The same applies inside a section. Bass drum splits that grow from unison to two parts to full splits across the season teach listening. Full splits from bar one teach counting and hoping.",
        ],
      },
      {
        heading: "Demand that grows beats demand that ambushes",
        paragraphs: [
          "Plot the book's hardest moments on a timeline. In a teaching book, the ceiling rises: the closer asks a little more than the opener, and the ballad gives hands and minds a place to recover and make music. In an ambush book, the hardest lick shows up early, at full tempo, with no related material before it — and your best rehearsals go to one measure.",
          "Also check who carries the demand. If the same three players have every feature while the rest of the section marks time, the book is written for a highlight reel. A pedagogical book distributes meaningful moments so every student has something to grow into.",
        ],
      },
    ],
    checklist: [
      "Trace one motif opener → closer: does it develop, or just repeat harder?",
      "Are lead-hand changes and accents prepared by the sticking?",
      "Does independence layer in (unison → hocket → counterpoint), or start at full complexity?",
      "Do bass splits and front ensemble parts grow across the season?",
      "Is the hardest material late and prepared, or early and isolated?",
      "Does every player get a moment worth practicing?",
    ],
  },
  {
    slug: "readability-and-balance",
    title: "Readability & Balance: Battery, Front Ensemble, and the Winds",
    lens: "Pedagogy",
    description:
      "A book your students can read is a book they can learn. What to check for notation clarity, front ensemble vs. battery balance, and parts that sit inside the winds book instead of on top of it.",
    sections: [
      {
        heading: "If they can't read it, they can't learn it",
        paragraphs: [
          "Readability is a teaching decision. Clean notation — consistent beaming, sensible measure groupings, dynamics and articulations that match how the part should sound — shortens the distance between the page and the first good rep. Dense pages with every grace note and diddle spelled out can look impressive and still slow a section down for weeks.",
          "Check the front ensemble parts especially. Mallet parts with clear voicing, practical four-mallet writing for the players you actually have, and accessory parts that are real musical jobs (not filler) tell you the writer has stood in front of a high school pit before.",
        ],
      },
      {
        heading: "Battery and front ensemble are one instrument",
        paragraphs: [
          "The most common balance problem in school books is two books stapled together: a battery book and a front ensemble book that happen to share measure numbers. In integrated writing, the front ensemble fills the harmonic and melodic space the battery can't, the battery drives time and impact, and they trade the spotlight instead of competing for it.",
          "Listen (or read) for doubling. Occasional doubling for impact is a choice; constant doubling is a crutch that muddies both sections and teaches neither to listen. And check the quiet moments: a writer who can score a ballad with restraint — fewer notes, better placed — understands balance better than one who fills every bar.",
        ],
      },
      {
        heading: "The percussion serves the winds book",
        paragraphs: [
          "Percussion writing lives inside someone else's arrangement. Check how the book handles wind entrances, releases, and phrase peaks: does it set them up, support them, and get out of the way? Books that play through every wind phrase at full density force the whole band to fight for clarity, and adjudicators hear it as clutter no matter how clean the execution is.",
          "The test is simple: at the show's biggest moment, is the percussion making the band sound bigger — or just making the percussion sound bigger?",
        ],
      },
    ],
    checklist: [
      "Is the notation clean enough for a first read to be productive?",
      "Are mallet parts voiced for the players you have, not an ideal pit?",
      "Do battery and front ensemble trade roles, or double each other constantly?",
      "Are quiet moments scored with restraint?",
      "Does the book set up wind entrances and releases instead of playing through them?",
      "At the biggest hit, does the whole band get bigger?",
    ],
  },
  {
    slug: "design-musicality-pacing-electronics",
    title: "The Design Lens: Musicality, Pacing, and Electronics",
    lens: "Design",
    description:
      "Beyond clean execution: how to judge a percussion book on musicality, orchestration choices, show integration, pacing across the production, and electronics that serve the music.",
    sections: [
      {
        heading: "Musicality is orchestration with intent",
        paragraphs: [
          "Design-level writing makes choices you can hear: this timbre for this color, this section silent so the next entrance lands, a battery feature that grows out of the wind phrase instead of interrupting it. When you evaluate a book, ask of each big moment: why these instruments, why now? If the answer is always 'because it's the loud part,' the design is thin.",
          "Orchestration also means range. A front ensemble that lives in one octave and a battery that never leaves forte will flatten even a well-paced show. Look for contrast written into the score, not left for the staff to manufacture in rehearsal.",
        ],
      },
      {
        heading: "Pacing is the whole show, not the movement",
        paragraphs: [
          "Directors often judge books movement by movement. Designers judge the arc. Map the production's energy: where does percussion drive, where does it color, where does it rest? A book with three identical climaxes has no climax. A book that spends its best idea in the opener has nowhere to go.",
          "Transitions are where pacing is won. Check how the book gets you from movement to movement — setups, segues, and the first ten seconds after a ballad. Writers who design transitions are designing the show; writers who only design features are designing moments.",
        ],
      },
      {
        heading: "Electronics should be an instrument, not a patch",
        paragraphs: [
          "Sound design and electronics are now part of the book, and they deserve the same scrutiny. Good electronics writing is playable, repeatable, and musical: samples triggered as part of the performance, synth parts that fill a real harmonic role, and a setup your staff can actually run on a Friday night with the crew you have.",
          "Red flags: electronics covering for thin writing, parts that only work with one specific rig, and no plan B when something doesn't fire. Ask any writer how the book sounds with the electronics muted. If the answer is 'it doesn't,' that's a design risk you're being asked to carry.",
        ],
      },
    ],
    checklist: [
      "Can you hear why each big moment uses those instruments?",
      "Is contrast (dynamics, timbre, density) written in, or left to rehearsal?",
      "Does the energy arc build across the whole show?",
      "Are transitions designed, or just survived?",
      "Are electronics playable and repeatable with your crew and rig?",
      "Does the book still work with the electronics muted?",
    ],
  },
];

export function getLearnGuide(slug: string): LearnGuide | undefined {
  return learnGuides.find((guide) => guide.slug === slug);
}
