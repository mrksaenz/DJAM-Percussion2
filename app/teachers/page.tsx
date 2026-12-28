import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SuggestSection } from "@/components/suggest-section";

export const metadata: Metadata = {
  title: "Teachers — Spotlights Worth Celebrating",
  description:
    "Monthly spotlights on percussion teachers doing it right — small schools first, in their words, with their permission. Nominate a teacher.",
  alternates: { canonical: "/teachers" },
};

// Teachers pillar (Dec 28, 2026). No spotlight publishes without the
// teacher's permission — the first is pending replies, so this page is
// the concept, the promise, and the nomination door. No names, no dates.
export default function TeachersPage() {
  return (
    <main className="min-h-screen bg-paper">
      <Header />
      <section className="px-5 pb-10 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-rosewood">
            No. 04 — Teachers
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-5xl font-black uppercase leading-[0.92] tracking-tight text-ink sm:text-6xl">
            The teachers who bring it to life
          </h1>
          <p className="mt-6 max-w-2xl font-serif text-2xl italic leading-9 text-ink">
            Writers get features. Teachers get the same respect.
          </p>
          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden border-[1.5px] border-ink">
                <Image
                  src="/photo-trumpets-grass.jpg"
                  alt="Row of trumpets resting on grass at golden hour"
                  fill
                  sizes="(max-width: 1024px) 100vw, 36rem"
                  className="photo-grade object-cover"
                />
                <span
                  className="tape-label absolute left-3 top-3"
                  style={{ transform: "rotate(1.5deg)" }}
                >
                  Rehearsal done
                </span>
              </div>
              <figcaption className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-steel">
                Real photo. Classroom and rehearsal shots join when teachers
                send theirs.
              </figcaption>
            </figure>
            <div className="space-y-5 leading-7 text-steel">
              <p>
                <strong className="text-ink">Teacher Spotlight, monthly.</strong>{" "}
                One percussion teacher or director, a short Q&amp;A in their
                words: their program, one thing that works, one piece of
                advice. A permanent page that stays searchable, with a link
                to their program. Small schools first — they&apos;re
                underserved, and they share.
              </p>
              <p>
                <strong className="text-ink">Program features.</strong> How a
                school builds its front ensemble on no budget. How a
                one-director program covers battery and pit. Practical
                takeaways, teacher as hero.
              </p>
              <p>
                <strong className="text-ink">Roundtables.</strong> One
                question, three or four teachers and writers, short answers.
                &ldquo;What do you wish directors knew before buying a
                book?&rdquo;
              </p>
              <p className="border-[1.5px] border-ink bg-tape p-5 text-ink">
                First spotlight: in the works. It runs when the teacher
                approves it — permission first, photo only if they send one,
                no rankings, ever.
              </p>
              <p>
                Know someone?{" "}
                <Link
                  href="/#suggest"
                  className="font-semibold text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
                >
                  Nominate a teacher →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
      <SuggestSection />
      <Footer />
    </main>
  );
}
