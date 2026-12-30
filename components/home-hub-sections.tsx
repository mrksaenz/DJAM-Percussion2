import Image from "next/image";
import Link from "next/link";
import {
  MaintainerCard,
  WriterCard,
  WriterLinkList,
} from "@/components/writer-card";
import { directoryEntries } from "@/lib/directory";
import { learnGuides } from "@/lib/learn";
import { resources } from "@/lib/resources";
import { publishedWriters, writers } from "@/lib/writers";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-rosewood">
      {children}
    </p>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
      {children}
    </h2>
  );
}

/** No. 01 — Learn, start here. The director's first click is learning. */
export function LearnStartHereSection() {
  return (
    <section className="px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="staff-lines mb-12" aria-hidden="true" />
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <SectionLabel>No. 01 — Learn · Start here</SectionLabel>
            <SectionTitle>What is the mission of the website?</SectionTitle>
            <p className="mt-5 max-w-md font-serif text-xl leading-8 text-ink">
              Showcase and curate the best writers for percussion in the
              marching arts. Celebrate the craft, and the teachers behind
              it.
            </p>
            <p className="mt-4 max-w-md leading-7 text-steel">
              Education first: plain guides that help any band director,
              anywhere, know what to look for.
            </p>
            <figure className="mt-8 max-w-md">
              <div className="relative aspect-[16/7] overflow-hidden border-[1.5px] border-ink">
                <Image
                  src="/photo-bass-drum.jpg"
                  alt="Taped bass drum mallet resting on a bass drum"
                  fill
                  sizes="(max-width: 1024px) 100vw, 28rem"
                  className="photo-grade object-cover"
                />
                <span className="tape-label absolute left-3 top-3">Rehearsal</span>
              </div>
            </figure>
          </div>
          <ol className="divide-y divide-ink/15 border-y-[1.5px] border-ink">
            {learnGuides.map((guide, index) => (
              <li key={guide.slug}>
                <Link
                  href={`/learn/${guide.slug}`}
                  className="group flex items-baseline gap-5 px-2 py-6 transition-colors hover:bg-paper2 sm:px-4"
                >
                  <span className="font-mono text-sm text-brass">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    <span className="block font-serif text-2xl font-medium leading-tight text-ink">
                      {guide.title}
                    </span>
                    <span className="mt-2 block text-[0.95rem] leading-7 text-steel">
                      {guide.description}
                    </span>
                    <span className="mt-2 block font-mono text-[0.68rem] uppercase tracking-[0.16em] text-rosewood">
                      {guide.lens} lens
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-display text-2xl font-bold text-ink transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Latest published feature, when one exists. Renders nothing until a
 * writer has agreed and the feature has published — never dated early. */
export function LatestFeatureSection() {
  const published = publishedWriters();
  const featured = published[published.length - 1];
  if (!featured) return null;

  return (
    <section className="px-5 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl border-[1.5px] border-ink bg-tape p-8 shadow-hard sm:p-10">
        <SectionLabel>Latest feature</SectionLabel>
        <h2 className="mt-3 font-serif text-4xl font-medium text-ink">
          {featured.name}
        </h2>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-steel">
          {featured.descriptor}. {featured.whyWeFeature ?? ""}
        </p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          <Link
            href={`/writers/${featured.slug}`}
            className="py-1 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-rosewood underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
          >
            Read the feature
          </Link>
          <a
            href={featured.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
          >
            Visit {featured.siteLabel} ↗
          </a>
        </div>
      </div>
    </section>
  );
}

/** No. 02 — Writers Worth Knowing, offset grid, Mark listed among them. */
export function WritersSection() {
  return (
    <section className="bg-paper2/60 px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionLabel>No. 02 — Writers</SectionLabel>
            <SectionTitle>Writers Worth Knowing</SectionTitle>
            <p className="mt-4 max-w-2xl font-serif text-xl italic leading-8 text-steel">
              Great writers doing great work. Links straight to their sites
              — go hear what they do.
            </p>
          </div>
          <Link
            href="/writers"
            className="py-1 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-rosewood underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
          >
            Browse all writers →
          </Link>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:pb-8">
          {writers.map((writer, index) => (
            <WriterCard
              key={writer.slug}
              writer={writer}
              offset={index % 3 === 1}
            />
          ))}
          <MaintainerCard offset={writers.length % 3 === 1} />
        </div>
        <WriterLinkList writers={writers} />
      </div>
    </section>
  );
}

/** No. 03 — Directory preview. Dark scoreboard section, honest score. */
export function DirectoryPreviewSection() {
  const featured =
    directoryEntries.find((entry) => entry.featured && entry.score) ??
    directoryEntries[0];
  const total = featured.score?.reduce((sum, c) => sum + c.score, 0);
  const others = directoryEntries.filter((entry) => entry.slug !== featured.slug);

  return (
    <section className="relative overflow-hidden bg-field px-5 py-14 text-tape sm:px-6 lg:px-8 lg:py-20">
      <div className="relative mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
          No. 03 — Directory
        </p>
        <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl">
          Who writes the book?
        </h2>
        <div className="mt-4 max-w-3xl space-y-4 font-serif text-xl leading-8 text-tape/90">
          <p>
            These are the people and shops writing great percussion books
            for school bands. We celebrate what they do — and we help you
            find the right fit for your program.
          </p>
          <p className="text-lg leading-8 text-tape/80">
            Our Director Fit Score looks at six things, each out of 5:
            fit to your band, difficulty you can dial up or down,
            electronics load, clear readable parts, support after you
            buy, and value that&apos;s clear up front. It&apos;s not a
            talent ranking. These folks can write. The score just helps
            you match a great book to your band.
          </p>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <article className="relative border-[1.5px] border-tape/70 p-6 sm:p-8">
            {total !== undefined ? (
              <span
                aria-hidden="true"
                className="outline-numeral-light pointer-events-none absolute -top-4 right-3 font-display text-8xl font-black leading-none"
              >
                {total}
              </span>
            ) : null}
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-brass">
              Featured entry
            </p>
            <h3 className="mt-3 font-serif text-3xl font-medium">
              {featured.name}
            </h3>
            {total !== undefined ? (
              <p className="mt-2 font-mono text-sm uppercase tracking-[0.16em] text-tape/85">
                Director Fit Score{" "}
                <span className="text-2xl font-medium text-tape">{total}</span>
                /30
              </p>
            ) : null}
            <p className="mt-4 leading-7 text-tape/85">{featured.offer}</p>
            {featured.bestFor ? (
              <p className="mt-4 leading-7 text-tape/85">
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-brass">
                  Best for{" "}
                </span>
                {featured.bestFor}
              </p>
            ) : null}
            <Link
              href={`/directory/${featured.slug}`}
              className="mt-6 inline-flex py-1 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-tape underline decoration-brass decoration-2 underline-offset-8 hover:decoration-tape"
            >
              Read the entry →
            </Link>
          </article>
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-tape/70">
              Also in the directory
            </p>
            <ul className="mt-4 divide-y divide-tape/15 border-y border-tape/15">
              {others.slice(0, 6).map((entry) => (
                <li key={entry.slug}>
                  <Link
                    href={`/directory/${entry.slug}`}
                    className="flex items-baseline justify-between gap-4 py-3 transition-colors hover:text-brass"
                  >
                    <span className="font-serif text-lg">{entry.name}</span>
                    <span className="shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-tape/60">
                      {entry.type}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/directory"
              className="mt-6 inline-flex py-1 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-tape underline decoration-brass/70 underline-offset-8 hover:decoration-tape"
            >
              Full directory →
            </Link>
          </div>
        </div>
        <p className="mt-10 max-w-3xl font-mono text-[0.7rem] leading-6 tracking-wide text-tape/60">
          A quick note: Mark, who runs this site, writes for schools too.
          His own work isn&apos;t scored here — this directory is for
          celebrating everybody else.
        </p>
      </div>
    </section>
  );
}

/** No. 04 — Teachers. Spotlight concept; first one pending permission. */
export function TeachersPreviewSection() {
  return (
    <section className="px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <figure>
          <div className="relative aspect-[4/3] overflow-hidden border-[1.5px] border-ink">
            <Image
              src="/images/teachers-tenor-line.svg"
              alt="Tenor drum line on the field"
              fill
              sizes="(max-width: 1024px) 100vw, 36rem"
                  unoptimized
              className="photo-grade object-cover"
            />
            <span
              className="tape-label absolute left-3 top-3"
              style={{ transform: "rotate(1.5deg)" }}
            >
              Golden hour, rehearsal done
            </span>
          </div>
        </figure>
        <div>
          <SectionLabel>No. 04 — Teachers</SectionLabel>
          <SectionTitle>The teachers who bring it to life</SectionTitle>
          <p className="mt-5 max-w-xl font-serif text-xl leading-8 text-ink">
            Writers get features. Teachers get the same respect.
          </p>
          <p className="mt-4 max-w-xl leading-7 text-steel">
            A monthly Teacher Spotlight: one percussion teacher, a short
            Q&amp;A in their words, one thing that works. Small schools
            first. First spotlight is in the works.
          </p>
          <p className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            <Link
              href="/teachers"
              className="py-1 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-rosewood underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
            >
              Teacher spotlights →
            </Link>
            <Link
              href="/#suggest"
              className="py-1 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
            >
              Nominate a teacher
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

/** No. 05 — Resources, light links out. */
export function ResourcesPreviewSection() {
  return (
    <section className="bg-paper2/60 px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionLabel>No. 05 — Resources</SectionLabel>
            <SectionTitle>Good teaching, elsewhere</SectionTitle>
          </div>
          <Link
            href="/resources"
            className="py-1 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-rosewood underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
          >
            All resources →
          </Link>
        </div>
        <ul className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {resources.slice(0, 4).map((resource) => (
            <li key={resource.name} className="border-t-[1.5px] border-ink pt-4">
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif text-xl font-medium leading-tight text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
              >
                {resource.name} ↗
              </a>
              <p className="mt-2 text-sm leading-6 text-steel">
                {resource.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** From the judge's chair — teaser until interviews are approved. */
export function JudgesChairSection() {
  return (
    <section className="px-5 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="staff-lines mb-10" aria-hidden="true" />
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <SectionLabel>Coming — From the judge&apos;s chair</SectionLabel>
            <p className="mt-4 font-serif text-2xl italic leading-snug text-ink sm:text-3xl">
              What do judges hear first? We&apos;re asking working judges,
              in plain words, for school directors.
            </p>
            <p className="mt-3 leading-7 text-steel">
              First interviews are in the works. Until then, start with
              the design lens.
            </p>
          </div>
          <Link
            href="/learn/design-musicality-pacing-electronics"
            className="shrink-0 py-1 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-rosewood underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
          >
            Read the design lens →
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Quiet arranging row — bottom of the homepage, above the footer.
 * The tile is gone from the homepage body (Dec 28, 2026). */
export function QuietArrangingRow() {
  return (
    <section className="px-5 pb-14 pt-2 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-3 border-t-[1.5px] border-ink pt-6">
        <p className="font-serif text-xl italic text-ink">
          Looking for an arranger?
        </p>
        <p className="text-sm text-steel">
          We also write for schools —{" "}
          <Link
            href="/write-with-us"
            className="font-semibold text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
          >
            here&apos;s that page →
          </Link>{" "}
          We keep the directory for celebrating everybody else.
        </p>
      </div>
    </section>
  );
}
