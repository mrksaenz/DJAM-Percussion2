import Link from "next/link";
import { specialtyLabels, type Writer } from "@/lib/writers";

/** Simple plain links to each writer's site, under the tiles. */
export function WriterLinkList({ writers }: { writers: Writer[] }) {
  return (
    <nav aria-label="Writer links" className="mt-10">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
        Their sites
      </p>
      <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
        {writers.map((writer) => (
          <li key={writer.slug}>
            <a
              href={writer.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
            >
              {writer.name} — {writer.siteLabel} ↗
            </a>
          </li>
        ))}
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

export function WriterCard({ writer }: { writer: Writer }) {
  const published = writer.confirmed && writer.status === "published";
  return (
    <article className="relative flex flex-col overflow-hidden rounded-[1.75rem] border border-black/5 bg-white/80 shadow-card transition-transform duration-300 hover:-translate-y-1">
      <div
        className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden"
        style={{ backgroundColor: writer.tileColor ?? "#f8efdf" }}
      >
        {writer.logo ? (
          // Brand mark from the writer's public website, on a clean plate
          // so mismatched logos still look intentional.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={writer.logo}
            alt={`${writer.name} logo`}
            loading="lazy"
            className="max-h-[55%] max-w-[60%] rounded-2xl bg-white/95 object-contain p-4 shadow-card"
          />
        ) : writer.image ? (
          // Hotlinked from the writer's public website; swapped for a
          // writer-supplied photo (or removed) on request.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={writer.image}
            alt={writer.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
            style={
              writer.imagePosition
                ? { objectPosition: writer.imagePosition }
                : undefined
            }
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center text-5xl font-bold tracking-[0.08em] text-[#7e5a1f]"
          >
            {initials(writer.name)}
          </span>
        )}
        <span className="absolute left-4 top-4 rounded-full border border-black/10 bg-white/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-steel">
          {published ? "Featured writer" : "Writer we admire"}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
      <h3 className="text-2xl font-semibold tracking-[-0.03em] text-ink">
        {writer.name}
      </h3>
      <p className="mt-2 text-sm leading-6 text-steel">{writer.descriptor}</p>
      <p className="mt-3 text-sm font-medium text-steel">{writer.region}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {writer.specialties.map((specialty) => (
          <li
            key={specialty}
            className="rounded-full bg-[#ece9e1] px-3 py-1 text-xs font-semibold text-ink"
          >
            {specialtyLabels[specialty]}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-4">
        {published ? (
          <Link
            href={`/writers/${writer.slug}`}
            className="relative z-10 text-sm font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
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
          className="text-sm font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition after:absolute after:inset-0 hover:decoration-[#c08c2e] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[#c08c2e]"
        >
          {writer.siteLabel} ↗
        </a>
      </div>
      </div>
    </article>
  );
}
