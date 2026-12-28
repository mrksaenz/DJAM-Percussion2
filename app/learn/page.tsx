import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { insightCards } from "@/lib/content";
import { learnGuides } from "@/lib/learn";

export const metadata: Metadata = {
  title: "Learn — What to Look for in a Great Percussion Book",
  description:
    "Guides for band directors: sticking and skill progression, readability, battery and front ensemble balance, pacing, and electronics — how to judge a percussion book before you commit.",
  alternates: { canonical: "/learn" },
};

// Learn leads the nav (Dec 28, 2026). Insights folds in here — one label
// for education content; /insights URLs keep working.
export default function LearnPage() {
  return (
    <main className="min-h-screen bg-paper">
      <Header />
      <section className="px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-rosewood">
            No. 01 — Learn
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-5xl font-black uppercase leading-[0.92] tracking-tight text-ink sm:text-6xl">
            What to look for in a great book
          </h1>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <div>
              <p className="max-w-2xl font-serif text-xl leading-8 text-ink">
                A percussion book is a marching percussion arrangement for
                one specific school and its wind book. Two lenses, every
                time: does it <em>teach</em> your students, and does it{" "}
                <em>serve the show</em>?
              </p>
              <p className="mt-4 max-w-2xl leading-7 text-steel">
                Written for the director who didn&apos;t major in percussion.
                Judge any writer&apos;s book with these — including ours.
                Then meet the{" "}
                <Link
                  href="/writers"
                  className="font-semibold text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
                >
                  writers worth knowing
                </Link>
                .
              </p>
            </div>
            <figure>
              <div className="relative aspect-[16/8] overflow-hidden border-[1.5px] border-ink">
                <Image
                  src="/photo-bass-drum.jpg"
                  alt="Taped bass drum mallet resting on a bass drum"
                  fill
                  sizes="(max-width: 1024px) 100vw, 30rem"
                  className="photo-grade object-cover"
                />
                <span className="tape-label absolute left-3 top-3">Start here</span>
              </div>
              <figcaption className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-steel">
                Real photo. Score-page and rehearsal slots join from the
                Drive library.
              </figcaption>
            </figure>
          </div>

          <ol className="mt-14 divide-y divide-ink/15 border-y-[1.5px] border-ink">
            {learnGuides.map((guide, index) => (
              <li key={guide.slug}>
                <Link
                  href={`/learn/${guide.slug}`}
                  className="group flex items-baseline gap-5 px-2 py-7 transition-colors hover:bg-paper2 sm:px-4"
                >
                  <span className="font-mono text-sm text-brass">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    <span className="block font-serif text-2xl font-medium leading-tight text-ink sm:text-3xl">
                      {guide.title}
                    </span>
                    <span className="mt-2 block max-w-3xl text-[0.95rem] leading-7 text-steel">
                      {guide.description}
                    </span>
                    <span className="mt-2 block font-mono text-[0.68rem] uppercase tracking-[0.16em] text-rosewood">
                      {guide.lens} lens · score-reading checklist inside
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

          <h2 className="mt-16 font-display text-3xl font-extrabold uppercase tracking-tight text-ink">
            From the writing desk
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-steel">
            Notes on how books get built and how arrangers and directors work
            well together.
          </p>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {insightCards.map((card, index) => (
              <li
                key={card.slug}
                className={`border-[1.5px] border-ink bg-tape p-6 ${
                  index === 1 ? "md:translate-y-6" : ""
                }`}
              >
                <h3 className="font-serif text-2xl font-medium leading-tight text-ink">
                  {card.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-7 text-steel">
                  {card.description}
                </p>
                <Link
                  href={`/insights/${card.slug}`}
                  className="mt-5 inline-flex py-1 font-mono text-[0.78rem] font-medium uppercase tracking-[0.14em] text-rosewood underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
                >
                  Read →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Footer />
    </main>
  );
}
