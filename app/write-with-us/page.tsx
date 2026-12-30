import type { Metadata } from "next";
import Link from "next/link";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HeroListen } from "@/components/hero-listen";
import { PortfolioSection } from "@/components/portfolio-section";
import { SamplesSection } from "@/components/samples-section";
import { SiteBackdrop } from "@/components/site-backdrop";
import { TailoredSection } from "@/components/tailored-section";

export const metadata: Metadata = {
  title: "Arranging — Custom Marching Percussion Books for Schools",
  description:
    "Custom battery and front ensemble books by Mark Saenz, a Texas percussion arranger and educator with 25+ years of writing experience. Hear real books, see real scores, and request a quote.",
  alternates: { canonical: "/write-with-us" },
};

export default function WriteWithUsPage() {
  return (
    <main className="min-h-screen">
      <SiteBackdrop />
      <Header />
      <section className="px-6 pb-4 pt-16 lg:px-8 lg:pt-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            Arranging
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-[-0.05em] text-ink sm:text-5xl">
            Custom percussion books, written for your students.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-steel">
            This site celebrates all writers. We write too — here's that
            page, and we keep the directory for celebrating everybody else. 25+ years
            of custom battery and front
            ensemble arranging, tailored to your personnel, your show, and
            your season. Not sure we&apos;re your fit?{" "}
            <Link
              href="/writers"
              className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
            >
              Here are writers we admire
            </Link>{" "}
            — and here&apos;s{" "}
            <Link
              href="/learn"
              className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
            >
              what to look for in any book
            </Link>
            , including ours.
          </p>
          <HeroListen />
        </div>
      </section>
      <AboutSection />
      <TailoredSection />
      <PortfolioSection />
      <SamplesSection />
      <section className="border-t border-black/5 px-6 py-14 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="max-w-3xl text-lg leading-8 text-steel">
            Want the inside view of how a book gets built?{" "}
            <Link
              href="/from-first-draft-to-field"
              className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
            >
              From first draft to field
            </Link>{" "}
            walks through the process, score and audio included.
          </p>
        </div>
      </section>
      <ContactSection />
      <Footer />
    </main>
  );
}
