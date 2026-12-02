import Link from "next/link";
import { insightCards } from "@/lib/content";

export function InsightsSection() {
  return (
    <section id="insights" className="border-t border-black/5 px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            Insights
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
            Insights &amp; Process
          </h2>
          <p className="mt-6 text-lg leading-8 text-steel">
            Practical, teacher-focused articles emphasizing what&apos;s possible when
            education and artistry go hand in hand.
          </p>
        </div>
        <Link
          href="/from-sketch-to-field"
          className="group mt-12 block rounded-[1.75rem] border border-black/5 bg-[linear-gradient(135deg,rgba(241,201,127,0.16),rgba(255,255,255,0.9))] p-7 shadow-card transition-transform duration-300 hover:-translate-y-1 sm:p-8"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#7e5a1f]">
            Inside the Book · New
          </p>
          <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
            From Sketch to Field: Inside Cleveland&apos;s 2026 Battery Book
          </h3>
          <p className="mt-3 max-w-3xl text-base leading-7 text-steel">
            The early GarageBand sketch, the finished opener with score, and the
            revisions that made it work for the students, with audio you can play.
          </p>
          <span className="mt-5 inline-flex text-sm font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition group-hover:decoration-[#c08c2e]">
            Read the walkthrough
          </span>
        </Link>
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {insightCards.map((card, index) => (
            <article
              key={card.title}
              className="rounded-[1.75rem] border border-black/5 bg-white/80 p-7 shadow-card transition-transform duration-300 hover:-translate-y-1"
            >
              <div
                aria-hidden
                className="h-1.5 w-16 rounded-full"
                style={{ background: card.accent }}
              />
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#355a41]">
                Blog Preview 0{index + 1}
              </p>
              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-ink">
                {card.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-steel">{card.description}</p>
              <Link
                href={`/insights/${card.slug}`}
                className="mt-6 inline-flex text-sm font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
              >
                Read More
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
