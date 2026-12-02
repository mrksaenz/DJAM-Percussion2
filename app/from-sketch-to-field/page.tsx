import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SiteBackdrop } from "@/components/site-backdrop";
import { ArticleAudio } from "@/components/article-audio";

export const metadata: Metadata = {
  title: "From Sketch to Field: Inside Cleveland's 2026 Battery Book",
  description:
    "A firsthand walkthrough of a custom marching percussion book: the early sketch, the finished opener with score, and the revisions that made it work for the students. By Mark Saenz.",
  alternates: { canonical: "/from-sketch-to-field" },
  openGraph: {
    title: "From Sketch to Field: Inside Cleveland's 2026 Battery Book",
    description:
      "How a real battery book goes from a GarageBand sketch to the field: audio, score excerpts, and the revisions behind them. By Mark Saenz.",
    images: ["/samples/score-2026-page-1.png"],
  },
};

const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "From Sketch to Field: Inside Cleveland's 2026 Battery Book",
  author: { "@id": "https://www.percussionwriting.com/#mark-saenz" },
  datePublished: "2026-12-02",
  mainEntityOfPage: "https://www.percussionwriting.com/from-sketch-to-field",
};

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-14 text-3xl font-bold tracking-[-0.04em] text-ink">
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-lg leading-8 text-steel">{children}</p>;
}

export default function FromSketchToField() {
  return (
    <main className="min-h-screen">
      <SiteBackdrop />
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <article className="px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/#insights"
            className="inline-flex text-sm font-semibold text-[#7e5a1f] underline decoration-[#f1c97f]/50 underline-offset-4 transition hover:decoration-[#c08c2e]"
          >
            &larr; Back to Insights
          </Link>
          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            Inside the Book
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-[-0.05em] text-ink sm:text-5xl">
            From Sketch to Field: Inside Cleveland&apos;s 2026 Battery Book
          </h1>
          <p className="mt-4 text-sm font-medium text-steel">
            By Mark Saenz &middot; Percussion Writing
          </p>
          <P>
            Every book starts with the students in front of me. Here is how
            Cleveland High School&apos;s 2026 battery book went from a
            GarageBand sketch to the field, and the choices along the way that
            made it theirs.
          </P>

          <H2>Know the ensemble first</H2>
          <P>
            Cleveland is a really gifted ensemble, and I have come to know the
            organization well. The students bring a strong fundamental
            structure, and the director and I rate each subgroup together every
            year. I understood what the snare line in particular could do:
            triplet rolls, good levels of flam, advanced rudiments. So the
            writing builds on the skills they do well: intricate rhythm, strong
            roll quality, good two-height groove figures, and a strong overall
            fundamental demand.
          </P>

          <H2>The sketch</H2>
          <P>
            Before a single measure is orchestrated, I mock the show up. This
            early GarageBand sketch of Part 2 is me finding the pulse and tempo
            that fit the production. The right pulse matters more than the
            notes at this stage. If the tempo fights the show, no amount of
            writing fixes it later.
          </P>
          <div className="mt-6">
            <ArticleAudio
              src="/samples/program-2026-part-2-mockup.mp3"
              label="Listen · Part 2 · Early Mock-Up"
              caption="GarageBand sketch, before orchestration"
              track="Part 2 · Early Mock-Up"
              program="Cleveland High School · 2026 program"
            />
          </div>

          <H2>The book as played</H2>
          <P>
            Here is the opener as the students played it, with the first two
            pages of the score. Two personnel realities shaped this book. The
            marimba section was strong, and their four-mallet demands have
            grown over the years, so the 2026 parts carry higher mallet demand
            in places, tiered down where other voices need to lead. They also
            had a really strong timpani player, so the timpani is featured
            often in this piece.
          </P>
          <div className="mt-6">
            <ArticleAudio
              src="/samples/cleveland-2026-opener-full-ensemble.mp3"
              label="Listen · Part 1 · Opener"
              caption="Full ensemble demo (VDL), the actual book the students played"
              track="Part 1 · Opener"
              program="Cleveland High School · 2026 program"
            />
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <Image
              src="/samples/score-2026-page-1.png"
              alt="Percussion score excerpt, Cleveland 2026 opener, page 1"
              width={850}
              height={1100}
              className="rounded-xl border border-black/10 shadow-sm"
            />
            <Image
              src="/samples/score-2026-page-2.png"
              alt="Percussion score excerpt, Cleveland 2026 opener, page 2"
              width={850}
              height={1100}
              className="rounded-xl border border-black/10 shadow-sm"
            />
          </div>
          <p className="mt-4 text-sm">
            <a
              href="/samples/cleveland-2026-part-1-percussion-score-excerpt.pdf"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
            >
              Open the full score excerpt (PDF)
            </a>
          </p>

          <H2>What changed along the way</H2>
          <P>
            Between the sketch and the field, the book gets revised until it
            works for the students playing it. One real revision from this
            book: there were moments when we wanted the battery to lay out and
            the front ensemble to support, and even moments when the keyboards
            were pulled out to let the woodwind voice carry the production.
            Those ensemble-transparency choices were revisions we agreed on
            together, and they made the production clearer. I write to
            strengths, not weaknesses. Creating the conditions for students to
            be successful is my highest priority in writing.
          </P>

          <H2>Steal this for your program</H2>
          <P>
            Three questions any director can ask of their own book: Does the
            pulse serve the production? Is every part written to a strength my
            students actually have? What would I cut first?
          </P>
          <div className="mt-10 rounded-[1.75rem] border border-black/5 bg-white/80 p-8 shadow-card">
            <p className="text-lg font-semibold tracking-[-0.02em] text-ink">
              Want a book built around your students?
            </p>
            <p className="mt-2 text-sm leading-6 text-steel">
              Tell me about your program and what you are planning, and I will
              come back with a quote.
            </p>
            <Link
              href="/#contact"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-ink px-7 py-3 text-sm font-semibold text-white transition hover:bg-black"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
