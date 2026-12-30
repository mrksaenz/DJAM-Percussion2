import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SiteBackdrop } from "@/components/site-backdrop";

export const metadata: Metadata = {
  title: "How the Director Fit Score Works | Percussion Writing",
  description:
    "Six things, each out of 5, for 30 total. Not a talent ranking — a way to match a great book to your band.",
  alternates: { canonical: "/directory/how-we-score" },
};

const criteria = [
  {
    name: "Fit to your band",
    line: "Can it be shaped around your kids and instruments?",
  },
  {
    name: "Difficulty dial",
    line: "Can you turn it up or down for your program?",
  },
  {
    name: "Electronics load",
    line: "What gear, staff time, and show-day risk does it take?",
  },
  {
    name: "Readability & parts",
    line: "Can your staff teach from it without fixing it first?",
  },
  {
    name: "Support & revisions",
    line: "What help do you get after you buy?",
  },
  {
    name: "Value",
    line: "Is the real cost clear up front?",
  },
];

export default function HowWeScorePage() {
  return (
    <main className="min-h-screen">
      <SiteBackdrop />
      <Header />
      <section className="px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            <Link href="/directory" className="hover:text-ink">
              Directory
            </Link>
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-[-0.05em] text-ink sm:text-5xl">
            How the Director Fit Score works.
          </h1>
          <p className="mt-6 text-lg leading-8 text-steel">
            Six things. Each scored out of 5. Thirty total.
          </p>

          <ul className="mt-8 grid gap-3">
            {criteria.map((c) => (
              <li
                key={c.name}
                className="flex flex-wrap items-baseline justify-between gap-2 rounded-2xl border border-black/5 bg-white/80 px-5 py-4 shadow-card"
              >
                <span className="text-base leading-7 text-steel">
                  <strong className="text-ink">{c.name}</strong> — {c.line}
                </span>
                <span className="shrink-0 rounded-full bg-[#f6ecda] px-3 py-1 text-sm font-semibold text-ink">
                  /5
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-3 text-lg leading-8 text-steel">
            <p>
              It&apos;s not a talent ranking. These folks can write.
            </p>
            <p>
              A lower score usually just means a book asks more of your
              program. For the right band, that might be exactly right.
            </p>
            <p>
              Scores are rolling out entry by entry, and every score shows
              its reasons. Judge for yourself.
            </p>
          </div>

          <p className="mt-10">
            <Link
              href="/directory"
              className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
            >
              Back to the directory →
            </Link>
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
