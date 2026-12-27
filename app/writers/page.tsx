import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SiteBackdrop } from "@/components/site-backdrop";
import { WriterCard } from "@/components/writer-card";
import { writers } from "@/lib/writers";

export const metadata: Metadata = {
  title: "Marching & Indoor Percussion Writers Worth Knowing",
  description:
    "A directory of marching and indoor percussion writers worth knowing — featured by Percussion Writing, because good writing deserves an audience.",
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
            Writers Worth Knowing
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-[-0.05em] text-ink sm:text-5xl">
            Great marching &amp; indoor percussion writers, featured because
            good writing deserves an audience.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-steel">
            We research the best percussion writing sites so directors
            don&apos;t have to start from a blank search bar. Below are
            writers we admire, with links straight to their work. As writers
            agree to be featured, each feature covers their sound, one piece
            to hear, and one craft tip — in their words, approved by them.
            Not sure how to judge a book? Start with our{" "}
            <Link
              href="/learn"
              className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
            >
              guides for directors
            </Link>
            .
          </p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {writers.map((writer) => (
              <WriterCard key={writer.slug} writer={writer} />
            ))}
          </div>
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
