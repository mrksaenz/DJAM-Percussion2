import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SiteBackdrop } from "@/components/site-backdrop";
import { WriterCard, WriterLinkList } from "@/components/writer-card";
import { writers } from "@/lib/writers";

export const metadata: Metadata = {
  title: "Writers Worth Knowing | Percussion Writing",
  description:
    "Marching and indoor percussion writers worth knowing — a directory by Percussion Writing.",
  alternates: { canonical: "/writers" },
};

export default function WritersPage() {
  return (
    <main className="min-h-screen">
      <SiteBackdrop />
      <Header />
      <section className="px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            The directory
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-[-0.05em] text-ink sm:text-5xl">
            Writers Worth Knowing
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-steel">
            Writers we admire, with links straight to their work. Features
            cover their sound, one piece to hear, and one craft tip — in
            their words, approved by them.
            Not sure how to judge a book? Start with our{" "}
            <Link
              href="/learn"
              className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
            >
              guides for directors
            </Link>
            .
          </p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {writers.map((writer) => (
              <WriterCard key={writer.slug} writer={writer} />
            ))}
          </div>
          <WriterLinkList writers={writers} />
          <p className="mt-12 max-w-3xl text-base leading-7 text-steel">
            Looking for a custom book for your program?{" "}
            <Link
              href="/write-with-us"
              className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
            >
              We write for schools too.
            </Link>
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
