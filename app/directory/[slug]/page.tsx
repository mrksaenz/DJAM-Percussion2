import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SiteBackdrop } from "@/components/site-backdrop";
import { directoryEntries, entryScore, getEntry } from "@/lib/directory";

export function generateStaticParams() {
  return directoryEntries.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) return {};
  return {
    title: `${entry.name} — Directory | Percussion Writing`,
    description: entry.offer,
    alternates: { canonical: `/directory/${entry.slug}` },
  };
}

export default async function DirectoryEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) notFound();
  const score = entryScore(entry);

  return (
    <main className="min-h-screen">
      <SiteBackdrop />
      <Header />
      <section className="px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            <Link href="/directory" className="hover:text-ink">
              Directory
            </Link>{" "}
            · {entry.type} · {entry.model}
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-[-0.05em] text-ink sm:text-5xl">
            {entry.name}
          </h1>
          <p className="mt-6 text-lg leading-8 text-steel">{entry.offer}</p>
          <p className="mt-4 text-base text-steel">
            {entry.specialties.join(" · ")} — {entry.levels} — {entry.region}{" "}
            —{" "}
            <a
              href={entry.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
            >
              {entry.siteLabel}
            </a>
          </p>

          {score !== null && entry.score ? (
            <>
              <div className="mt-10 rounded-[1.75rem] border border-black/5 bg-white/80 p-7 shadow-card">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7e5a1f]">
                  Director Fit Score
                </p>
                <p className="mt-2 text-5xl font-bold tracking-[-0.05em] text-ink">
                  {score}
                  <span className="text-2xl text-steel">/30</span>
                </p>
                <p className="mt-3 text-base leading-7 text-steel">
                  How well this fits a school program, across the six
                  things directors ask about. Not a talent ranking — these
                  folks can write. Last checked {entry.lastChecked}.
                </p>
              </div>

              <div className="mt-8 grid gap-5">
                {entry.score.map((c) => (
                  <article
                    key={c.name}
                    className="rounded-[1.75rem] border border-black/5 bg-white/80 p-6 shadow-card"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="text-xl font-semibold tracking-[-0.03em] text-ink">
                        {c.name}
                      </h2>
                      <span className="rounded-full bg-[#f6ecda] px-3 py-1 text-sm font-semibold text-ink">
                        {c.score}/5
                      </span>
                    </div>
                    <p className="mt-1 text-sm italic text-steel">{c.question}</p>
                    <p className="mt-3 text-base leading-7 text-steel">
                      {c.evidence}
                    </p>
                    <p className="mt-3 text-sm text-steel">
                      Source:{" "}
                      <a
                        href={c.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
                      >
                        {c.sourceLabel}
                      </a>
                    </p>
                  </article>
                ))}
              </div>

              {entry.bestFor && (
                <p className="mt-8 text-base leading-7 text-steel">
                  <strong className="text-ink">Best for:</strong>{" "}
                  {entry.bestFor}
                </p>
              )}
              {entry.watchOutFor && (
                <p className="mt-3 text-base leading-7 text-steel">
                  <strong className="text-ink">Good to know:</strong>{" "}
                  {entry.watchOutFor}
                </p>
              )}
              {entry.directorsSay && (
                <p className="mt-3 text-base leading-7 text-steel">
                  <strong className="text-ink">What directors say:</strong>{" "}
                  {entry.directorsSay}
                </p>
              )}
            </>
          ) : (
            <p className="mt-10 rounded-2xl border border-black/5 bg-white/70 p-5 text-base leading-7 text-steel">
              We&apos;re still doing our homework here, so no Director Fit
              Score yet. The basics below are a good place to start —
              go see their work. Last checked {entry.lastChecked}.
            </p>
          )}

          <div className="mt-10 grid gap-4 text-base leading-7 text-steel">
            <p>
              <strong className="text-ink">Licensing:</strong>{" "}
              {entry.licensing}
            </p>
            <p>
              <strong className="text-ink">Our connection:</strong>{" "}
              {entry.relationship}
            </p>
            <p>
              This site is run by Mark Saenz, who writes for schools too.
              His own work isn&apos;t scored here, and nobody pays to be
              listed. See something we got wrong? Tell us — we&apos;ll
              fix it and date the change.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
