import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SuggestSection } from "@/components/suggest-section";
import {
  MaintainerCard,
  WriterCard,
  WriterLinkList,
} from "@/components/writer-card";
import { writers } from "@/lib/writers";

export const metadata: Metadata = {
  title: "Writers Worth Knowing",
  description:
    "Marching and indoor percussion writers worth knowing — links straight to their work, features only with their permission.",
  alternates: { canonical: "/writers" },
};

export default function WritersPage() {
  return (
    <main className="min-h-screen bg-paper">
      <Header />
      <section className="px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-rosewood">
            No. 02 — Writers
          </p>
          <h1 className="mt-3 font-display text-5xl font-black uppercase leading-[0.92] tracking-tight text-ink sm:text-6xl">
            Writers Worth Knowing
          </h1>
          <p className="mt-6 max-w-3xl font-serif text-xl leading-8 text-ink">
            Everybody on one list — including the guy who runs this site.
            Find someone. Features cover their sound, one piece to hear, and
            one craft tip, in their words and approved by them.
          </p>
          <p className="mt-4 max-w-3xl leading-7 text-steel">
            Not sure how to judge a book? Start with our{" "}
            <Link
              href="/learn"
              className="font-semibold text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
            >
              guides for directors
            </Link>
            . Shopping more broadly? The{" "}
            <Link
              href="/directory"
              className="font-semibold text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
            >
              directory
            </Link>{" "}
            scores fit and transparency from evidence.
          </p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:pb-8">
            {writers.map((writer, index) => (
              <WriterCard
                key={writer.slug}
                writer={writer}
                offset={index % 3 === 1}
              />
            ))}
            <MaintainerCard offset={writers.length % 3 === 1} />
          </div>
          <WriterLinkList writers={writers} />
        </div>
      </section>
      <SuggestSection />
      <Footer />
    </main>
  );
}
