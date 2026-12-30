import Link from "next/link";
import { maintainer, specialtyLabels, type Writer } from "@/lib/writers";

/** Simple plain links to each writer's site, under the tiles. */
export function WriterLinkList({ writers }: { writers: Writer[] }) {
  return (
    <nav aria-label="Writer links" className="mt-12">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-rosewood">
        Their sites
      </p>
      <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {writers.map((writer) => (
          <li key={writer.slug}>
            <a
              href={writer.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 font-semibold text-ink underline decoration-brass/60 underline-offset-4 transition hover:decoration-rosewood"
            >
              {writer.name} — {writer.siteLabel} ↗
            </a>
          </li>
        ))}
        <li>
          <Link
            href={maintainer.arrangingHref}
            className="py-1 font-semibold text-ink underline decoration-brass/60 underline-offset-4 transition hover:decoration-rosewood"
          >
            {maintainer.name} — arranging, this site
          </Link>
        </li>
      </ul>
    </nav>
  );
}

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function WriterCard({
  writer,
  offset = false,
}: {
  writer: Writer;
  /** Broken-grid offset on desktop; flush on mobile. */
  offset?: boolean;
}) {
  const published = writer.confirmed && writer.status === "published";
  return (
    <article
      className={`relative flex flex-col overflow-hidden border-[1.5px] border-ink bg-tape ${
        offset ? "lg:translate-y-8" : ""
      }`}
    >
      <div
        className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden"
        style={{ backgroundColor: writer.tileColor ?? "#E9DFCC" }}
      >
        {writer.logo ? (
          // Brand mark from the writer's public website, on a clean plate
          // so mismatched logos still look intentional.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={writer.logo}
            alt={`${writer.name} logo`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="max-h-[55%] max-w-[60%] bg-tape object-contain p-4"
          />
        ) : writer.image ? (
          // Hotlinked from the writer's public website; swapped for a
          // writer-supplied photo (or removed) on request.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={writer.image}
            alt={writer.name}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="photo-grade absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            style={
              writer.imagePosition
                ? { objectPosition: writer.imagePosition }
                : undefined
            }
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center font-display text-5xl font-black tracking-[0.08em] text-tape/90"
          >
            {initials(writer.name)}
          </span>
        )}
        <span className="tape-label absolute left-3 top-3">
          {published ? "Featured writer" : "Writer we admire"}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-[1.7rem] font-medium leading-tight text-ink">
          {writer.name}
        </h3>
        <p className="mt-2 text-sm leading-6 text-steel">{writer.descriptor}</p>
        <p className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-steel">
          {writer.region}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {writer.specialties.map((specialty) => (
            <li
              key={specialty}
              className="border border-ink/25 px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink"
            >
              {specialtyLabels[specialty]}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5">
          {published ? (
            <Link
              href={`/writers/${writer.slug}`}
              className="relative z-10 py-1 font-mono text-[0.78rem] font-medium uppercase tracking-[0.14em] text-rosewood underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
            >
              Read the feature
            </Link>
          ) : null}
          {/* Stretched link: the whole tile opens the writer's main site
              in a new tab. "Read the feature" sits above it (z-10). */}
          <a
            href={writer.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${writer.name} — ${writer.siteLabel} (opens in a new tab)`}
            className="py-1 font-mono text-[0.78rem] font-medium uppercase tracking-[0.14em] text-ink underline decoration-brass/60 underline-offset-4 transition after:absolute after:inset-0 hover:decoration-rosewood focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-rosewood"
          >
            {writer.siteLabel} ↗
          </a>
        </div>
      </div>
    </article>
  );
}

/** Mark, listed among the writers — creator, not a secret,
 * and never featured or scored on his own site. No photo here by design. */
export function MaintainerCard({ offset = false }: { offset?: boolean }) {
  return (
    <article
      className={`relative flex flex-col overflow-hidden border-[1.5px] border-ink bg-paper2 ${
        offset ? "lg:translate-y-8" : ""
      }`}
    >
      <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-field">
        <span
          aria-hidden="true"
          className="font-display text-5xl font-black tracking-[0.08em] text-tape/90"
        >
          MS
        </span>
        <span
          className="tape-label absolute left-3 top-3"
          style={{ transform: "rotate(1.5deg)" }}
        >
          Creator
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-[1.7rem] font-medium leading-tight text-ink">
          {maintainer.name}
        </h3>
        <p className="mt-2 text-sm leading-6 text-steel">
          {maintainer.descriptor}.
        </p>
        <p className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-steel">
          {maintainer.region}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {maintainer.specialties.map((specialty) => (
            <li
              key={specialty}
              className="border border-ink/25 px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink"
            >
              {specialtyLabels[specialty]}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5">
          <Link
            href={maintainer.aboutHref}
            className="py-1 font-mono text-[0.78rem] font-medium uppercase tracking-[0.14em] text-rosewood underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
          >
            About
          </Link>
          <Link
            href={maintainer.arrangingHref}
            className="py-1 font-mono text-[0.78rem] font-medium uppercase tracking-[0.14em] text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
          >
            Arranging
          </Link>
        </div>
      </div>
    </article>
  );
}
