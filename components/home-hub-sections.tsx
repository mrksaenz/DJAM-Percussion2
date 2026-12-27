import Link from "next/link";
import { WriterCard } from "@/components/writer-card";
import { learnGuides } from "@/lib/learn";
import { formatFeatureDate, writers } from "@/lib/writers";

/** Latest published feature, or the next one coming, as a big card. */
export function LatestFeatureSection() {
  const published = writers.filter((w) => w.status === "published");
  const featured =
    published[published.length - 1] ??
    writers.find((w) => w.status === "coming-soon");
  if (!featured) return null;
  const comingSoon = featured.status === "coming-soon";

  return (
    <section className="px-6 py-14 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
          Writers Worth Knowing
        </p>
        <div className="mt-6 rounded-[2rem] border border-black/5 bg-[linear-gradient(135deg,rgba(241,201,127,0.16),rgba(255,255,255,0.92))] p-8 shadow-card sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#7e5a1f]">
            {comingSoon
              ? `First feature · ${formatFeatureDate(featured.featureDate)}`
              : "Latest feature"}
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] text-ink sm:text-4xl">
            {featured.name}
          </h2>
          <p className="mt-3 max-w-3xl text-lg leading-8 text-steel">
            {featured.descriptor}.{" "}
            {comingSoon
              ? "Our opening feature in a series celebrating the writers behind great marching and indoor percussion books — their sound, a piece to hear, and one craft tip for directors."
              : (featured.whyWeFeature ?? "")}
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            <Link
              href={`/writers/${featured.slug}`}
              className="text-sm font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
            >
              {comingSoon ? "About the series" : "Read the feature"}
            </Link>
            <a
              href={featured.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
            >
              Visit {featured.siteLabel} ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Directory highlights — the writers coming up in the series. */
export function DirectoryHighlightsSection() {
  return (
    <section className="border-t border-black/5 px-6 py-14 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
              The directory
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
              Writers worth knowing
            </h2>
          </div>
          <Link
            href="/writers"
            className="text-sm font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
          >
            Browse all writers
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {writers.slice(0, 4).map((writer) => (
            <WriterCard key={writer.slug} writer={writer} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Start-here doors for directors. */
export function StartHereSection() {
  const doors = [
    {
      title: "Shopping for a writer",
      body: "Start with the directory — writers we admire, what they do best, and where to find them.",
      href: "/writers",
      cta: "Meet the writers",
    },
    {
      title: "Judging a book",
      body: "Pedagogy and design guides: what to look for in sticking, balance, pacing, and electronics before you commit.",
      href: "/learn",
      cta: "Read the guides",
    },
    {
      title: "Want us to write yours",
      body: "Oh, by the way — we write custom books for schools too, tailored to your students and your show.",
      href: "/write-with-us",
      cta: "Write with us",
    },
  ];
  return (
    <section className="border-t border-black/5 px-6 py-14 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
          Start here, directors
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {doors.map((door) => (
            <article
              key={door.title}
              className="rounded-[1.75rem] border border-black/5 bg-white/80 p-7 shadow-card transition-transform duration-300 hover:-translate-y-1"
            >
              <h3 className="text-2xl font-semibold tracking-[-0.03em] text-ink">
                {door.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-steel">{door.body}</p>
              <Link
                href={door.href}
                className="mt-5 inline-flex text-sm font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
              >
                {door.cta}
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-8 text-base leading-7 text-steel">
          New here? Start with{" "}
          <Link
            href={`/learn/${learnGuides[0].slug}`}
            className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
          >
            {learnGuides[0].title}
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

/** The quiet "oh by the way" arranging strip. */
export function ArrangingStripSection() {
  return (
    <section className="border-t border-black/5 px-6 py-14 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-black/5 bg-white/80 p-8 shadow-card sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
              Oh, by the way
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] text-ink sm:text-4xl">
              We also write for schools.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-steel">
              25+ years of custom battery and front ensemble books, written to
              your students, your show, and your season — with a teacher-first
              process from first draft to field.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
            <Link
              href="/write-with-us"
              className="inline-flex items-center justify-center rounded-full bg-ink px-7 py-3 text-sm font-semibold text-white transition hover:bg-black"
            >
              Hear the writing
            </Link>
            <Link
              href="/write-with-us#contact"
              className="inline-flex items-center justify-center rounded-full border border-[#d7b26d] bg-[#f6ecda] px-7 py-3 text-sm font-semibold text-ink transition hover:border-[#c08c2e] hover:bg-[#efddb8]"
            >
              Get a quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
