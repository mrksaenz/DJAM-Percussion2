import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { bioParagraphs } from "@/lib/content";
import { maintainer, writers } from "@/lib/writers";

export const metadata: Metadata = {
  title: "About — Why This Site Exists",
  description:
    "Percussion Writing celebrates the people who write marching percussion and the teachers who bring it to life. Kept by Mark Saenz in El Paso, Texas.",
  alternates: { canonical: "/about" },
};

// Mission first, Mark third (Dec 28, 2026). Photo kept for now — Mark's
// call to drop it; flagged in the PR.
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-paper">
      <Header />
      <section className="px-5 pb-14 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-rosewood">
            About
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-5xl font-black uppercase leading-[0.92] tracking-tight text-ink sm:text-6xl">
            Part of the art, not just one arranger
          </h1>
          <div className="mt-8 max-w-3xl space-y-5 font-serif text-xl leading-9 text-ink">
            <p>
              This site exists to promote all who write percussion parts for
              marching bands — celebrating the craft, and offering education
              and recognition to the people who dedicate themselves to it,
              and to those who dedicate themselves to teaching it.
            </p>
            <p className="text-lg leading-8 text-steel">
              So:{" "}
              <Link href="/learn" className="font-semibold text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood">
                guides
              </Link>{" "}
              that help directors judge a book,{" "}
              <Link href="/writers" className="font-semibold text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood">
                writers worth knowing
              </Link>
              , a{" "}
              <Link href="/directory" className="font-semibold text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood">
                directory
              </Link>{" "}
              of who writes what, and{" "}
              <Link href="/teachers" className="font-semibold text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood">
                teachers
              </Link>{" "}
              worth celebrating. Recognition when it&apos;s deserved, even if
              the work goes somewhere else. That&apos;s the point.
            </p>
          </div>

          <div className="staff-lines my-14" aria-hidden="true" />

          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
            The people
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-steel">
            Everybody on one list, so you can find someone. Features run only
            with each writer&apos;s permission.
          </p>
          <ul className="mt-8 divide-y divide-ink/15 border-y-[1.5px] border-ink">
            {writers.map((writer) => (
              <li
                key={writer.slug}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-2 py-4 sm:px-4"
              >
                <span>
                  <a
                    href={writer.siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-2xl font-medium text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
                  >
                    {writer.name} ↗
                  </a>
                  <span className="mt-1 block text-sm text-steel">
                    {writer.descriptor}
                  </span>
                </span>
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-steel">
                  Writer we admire
                </span>
              </li>
            ))}
            <li className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 bg-paper2/70 px-2 py-4 sm:px-4">
              <span>
                <span className="font-serif text-2xl font-medium text-ink">
                  {maintainer.name}
                </span>
                <span className="mt-1 block text-sm text-steel">
                  {maintainer.descriptor}
                </span>
              </span>
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-rosewood">
                Runs this site
              </span>
            </li>
          </ul>
          <p className="mt-6 leading-7 text-steel">
            Who are we missing?{" "}
            <Link
              href="/#suggest"
              className="font-semibold text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
            >
              Suggest someone to showcase →
            </Link>
          </p>

          <div className="staff-lines my-14" aria-hidden="true" />

          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <figure className="max-w-xs">
              <div className="relative aspect-square overflow-hidden border-[1.5px] border-ink">
                <Image
                  src="/photo-mark-saenz.jpg"
                  alt="Mark Saenz, percussion writer and educator"
                  fill
                  sizes="20rem"
                  className="photo-grade object-cover"
                />
                <span className="tape-label absolute left-3 top-3">El Paso, TX</span>
              </div>
              <figcaption className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-steel">
                Mark Saenz — maintainer, writer, educator
              </figcaption>
            </figure>
            <div>
              <h2 className="font-serif text-3xl font-medium text-ink">
                Who keeps this site
              </h2>
              <div className="mt-5 space-y-4 leading-7 text-steel">
                <p>{bioParagraphs[0]}</p>
                <p>{bioParagraphs[2]}</p>
                <p>
                  He writes for schools too, 25+ years in. That work lives on
                  one quiet page:{" "}
                  <Link
                    href="/write-with-us"
                    className="font-semibold text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
                  >
                    Arranging →
                  </Link>{" "}
                  He is never scored in this site&apos;s directory.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
