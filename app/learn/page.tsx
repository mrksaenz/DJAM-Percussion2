import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SiteBackdrop } from "@/components/site-backdrop";
import { learnGuides } from "@/lib/learn";

export const metadata: Metadata = {
  title: "What to Look for in a Great Percussion Book — Guides for Directors",
  description:
    "Pedagogy and design guides for band directors: sticking and skill progression, readability, battery and front ensemble balance, pacing, and electronics — how to judge a percussion book before you commit.",
  alternates: { canonical: "/learn" },
};

export default function LearnPage() {
  return (
    <main className="min-h-screen">
      <SiteBackdrop />
      <Header />
      <section className="px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            Learn
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-[-0.05em] text-ink sm:text-5xl">
            What to look for in a great percussion book.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-steel">
            Two lenses, every time. <strong className="text-ink">Pedagogy:</strong>{" "}
            does the book teach your students — sticking logic, skill
            progression, readability, balance?{" "}
            <strong className="text-ink">Design:</strong> does it serve the
            show — musicality, orchestration, pacing, electronics? These
            guides help you judge any writer&apos;s book, including ours.
            Then meet the{" "}
            <Link
              href="/writers"
              className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
            >
              writers worth knowing
            </Link>
            .
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {learnGuides.map((guide) => (
              <article
                key={guide.slug}
                className="flex flex-col rounded-[1.75rem] border border-black/5 bg-white/80 p-7 shadow-card transition-transform duration-300 hover:-translate-y-1"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7e5a1f]">
                  {guide.lens}
                </p>
                <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-ink">
                  {guide.title}
                </h2>
                <p className="mt-3 text-base leading-7 text-steel">
                  {guide.description}
                </p>
                <Link
                  href={`/learn/${guide.slug}`}
                  className="mt-auto inline-flex pt-6 text-sm font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
                >
                  Read the guide
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
