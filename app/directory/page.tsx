import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SiteBackdrop } from "@/components/site-backdrop";
import { directoryEntries, entryScore } from "@/lib/directory";

export const metadata: Metadata = {
  title: "Percussion Writers Directory | Percussion Writing",
  description:
    "Great people and shops writing marching percussion books for school bands — and a plain Director Fit Score to help you find the right match for your program.",
  alternates: { canonical: "/directory" },
};

export default function DirectoryPage() {
  const featured = directoryEntries.filter((e) => e.featured);
  const rest = directoryEntries.filter((e) => !e.featured);
  return (
    <main className="min-h-screen">
      <SiteBackdrop />
      <Header />
      <section className="px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            Directory
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-[-0.05em] text-ink sm:text-5xl">
            Who writes the books.
          </h1>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-8 text-steel">
            <p>
              These are the people and shops writing great percussion
              books for school bands. We&apos;re glad they&apos;re out
              there doing it. This directory helps you find the right
              match for your program.
            </p>
            <p>
              The <strong className="text-ink">Director Fit Score</strong>{" "}
              is simple. Six things, each scored out of 5, for 30 total:
            </p>
            <ul className="grid gap-2 text-base leading-7 sm:grid-cols-2">
              <li><strong className="text-ink">Fit to your band</strong> — can it be shaped around your kids and instruments?</li>
              <li><strong className="text-ink">Difficulty dial</strong> — can you turn it up or down for your program?</li>
              <li><strong className="text-ink">Electronics load</strong> — what gear, staff time, and show-day risk does it take?</li>
              <li><strong className="text-ink">Readability &amp; parts</strong> — can your staff teach from it without fixing it first?</li>
              <li><strong className="text-ink">Support &amp; revisions</strong> — what help do you get after you buy?</li>
              <li><strong className="text-ink">Value</strong> — is the real cost clear up front?</li>
            </ul>
            <p>
              It&apos;s not a talent ranking. These folks can write. A
              lower score usually just means a book asks more of your
              program — more electronics, less flexibility, harder parts.
              For the right band, that might be exactly right. Every score
              shows its reasons and links to the source, so you can judge
              for yourself.
            </p>
          </div>
          <p className="mt-6 max-w-3xl rounded-2xl border border-black/5 bg-white/70 p-5 text-base leading-7 text-steel">
            A quick note: this site is run by Mark Saenz, who writes for
            schools too. His own work isn&apos;t scored here. Everybody
            listed earned their spot by doing good work for directors,
            and nobody pays to be here.
          </p>

          <h2 className="mt-14 text-2xl font-semibold tracking-[-0.03em] text-ink">
            Featured entry
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {featured.map((entry) => (
              <EntryCard key={entry.slug} slug={entry.slug} />
            ))}
          </div>

          <h2 className="mt-14 text-2xl font-semibold tracking-[-0.03em] text-ink">
            More great options
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-steel">
            More shops worth knowing. We&apos;re adding Director Fit
            Scores one at a time as we do the homework on each — a new
            featured entry every week.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((entry) => (
              <EntryCard key={entry.slug} slug={entry.slug} />
            ))}
          </div>

          <p className="mt-14 max-w-3xl text-base leading-7 text-steel">
            Run one of these shops and see something we got wrong? Tell
            us — we&apos;ll fix it and date the change. Want to meet the
            writers first? Start with the{" "}
            <Link
              href="/writers"
              className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
            >
              writers worth knowing
            </Link>
            .
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}

function EntryCard({ slug }: { slug: string }) {
  const entry = directoryEntries.find((e) => e.slug === slug)!;
  const score = entryScore(entry);
  return (
    <article className="flex flex-col rounded-[1.75rem] border border-black/5 bg-white/80 p-6 shadow-card transition-transform duration-300 hover:-translate-y-1">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7e5a1f]">
        {entry.type} · {entry.model}
      </p>
      <h3 className="mt-3 text-xl font-semibold tracking-[-0.03em] text-ink">
        {entry.name}
      </h3>
      <p className="mt-2 flex-1 text-base leading-7 text-steel">{entry.offer}</p>
      <p className="mt-3 text-sm text-steel">
        {entry.specialties.join(" · ")} — {entry.levels} — {entry.region}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {score !== null ? (
          <span className="rounded-full bg-[#f6ecda] px-3 py-1 text-sm font-semibold text-ink">
            Director Fit {score}/30
          </span>
        ) : (
          <span className="rounded-full bg-black/5 px-3 py-1 text-sm font-medium text-steel">
            Score coming soon
          </span>
        )}
        <Link
          href={`/directory/${entry.slug}`}
          className="text-sm font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
        >
          See entry
        </Link>
        <a
          href={entry.siteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-steel underline decoration-black/15 underline-offset-4 transition hover:text-ink"
        >
          {entry.siteLabel}
        </a>
      </div>
    </article>
  );
}
