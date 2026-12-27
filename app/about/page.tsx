import type { Metadata } from "next";
import Link from "next/link";
import { BioSection } from "@/components/bio-section";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SiteBackdrop } from "@/components/site-backdrop";

export const metadata: Metadata = {
  title: "About — The Research Mission",
  description:
    "Percussion Writing researches the best marching and indoor percussion writing sites and celebrates the writers behind great books. Oh, by the way — we write for schools too.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <SiteBackdrop />
      <Header />
      <section className="px-6 pb-4 pt-16 lg:px-8 lg:pt-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            About
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-[-0.05em] text-ink sm:text-5xl">
            Good writing deserves an audience.
          </h1>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-8 text-steel">
            <p>
              Percussion Writing is a research hub for marching and indoor
              percussion writing. We feature great writers and their websites
              in{" "}
              <Link
                href="/writers"
                className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
              >
                Writers Worth Knowing
              </Link>
              , and we publish{" "}
              <Link
                href="/learn"
                className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
              >
                guides for directors
              </Link>{" "}
              on what to look for in a great book — pedagogically and as
              design. Recognition when it&apos;s deserved, even if the work
              goes somewhere else. That&apos;s the point.
            </p>
            <p>
              Oh, by the way — we also write for schools. Custom battery and
              front ensemble books, 25+ years in, tailored to each
              program&apos;s students and show.{" "}
              <Link
                href="/write-with-us"
                className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
              >
                Hear the writing
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
      <BioSection />
      <Footer />
    </main>
  );
}
