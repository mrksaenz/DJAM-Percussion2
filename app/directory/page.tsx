import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SiteBackdrop } from "@/components/site-backdrop";
import { directoryEntries, entryScore } from "@/lib/directory";

export const metadata: Metadata = {
  title: "Percussion Writers Directory | Percussion Writing",
  description:
    "Who writes marching percussion books, what they offer, and how clearly it fits a school program. Director Fit Scores from cited evidence — no invented ratings.",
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
          <p className="mt-6 max-w-3xl text-lg leading-8 text-steel">
            Everyone we can verify, in one place. The{" "}
            <strong className="text-ink">Director Fit Score</strong> measures
            how clearly a writer or show fits a school program, based on
            public evidence. It is not a ranking of musical talent. Every
            score links to its evidence. Entries without enough evidence say
            so — profile only, no score.
          </p>
          <p className="mt-4 max-w-3xl rounded-2xl border border-black/5 bg-white/70 p-5 text-base leading-7 text-steel">
            Straight up: Percussion Writing is run by Mark Saenz, who also
            writes custom percussion books for schools. Writers are listed
            because their work may help directors — including when another
            writer is the better fit. Mark&apos;s own service is never
            scored. No pay-to-play, ever.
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
            Profile only — not scored yet
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-steel">
            Factual basics, checked and linked. Scores come when public
            evidence covers at least four of the six criteria. One featured
            entry a week, in the open.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((entry) => (
              <EntryCard key={entry.slug} slug={entry.slug} />
            ))}
          </div>

          <p className="mt-14 max-w-3xl text-base leading-7 text-steel">
            Run one of these shops and see a fact wrong? Tell us and we fix
            it, dated, in the open. Want the curated side instead? Meet the{" "}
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
            Profile only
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
