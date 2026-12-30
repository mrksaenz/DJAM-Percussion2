import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { resources } from "@/lib/resources";

export const metadata: Metadata = {
  title: "Resources — Good Teaching, Elsewhere",
  description:
    "Marching Arts Education, Halftime Magazine, Vic Firth/Zildjian Education, PAS, Music for All, Tapspace, WGI, and DCI — good teaching for band directors, wherever it lives.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-paper">
      <Header />
      <section className="px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-rosewood">
            No. 05 — Resources
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-5xl font-black uppercase leading-[0.92] tracking-tight text-ink sm:text-6xl">
            Good teaching, elsewhere
          </h1>
          <p className="mt-6 max-w-2xl font-serif text-2xl italic leading-9 text-ink">
            We&apos;re one small site. These folks teach too — go learn from
            them.
          </p>
          <figure className="mt-10">
            <div className="relative aspect-[16/7] overflow-hidden border-[1.5px] border-ink">
              <Image
                src="/images/resources-rooftop-drums.svg"
                alt="Drums on a rooftop with a city skyline behind them"
                fill
                sizes="(max-width: 1024px) 100vw, 72rem"
                unoptimized
                className="photo-grade object-cover"
              />
            </div>
          </figure>
          <ul className="mt-12 divide-y divide-ink/15 border-y-[1.5px] border-ink">
            {resources.map((resource, index) => (
              <li key={resource.name}>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-baseline gap-5 px-2 py-6 transition-colors hover:bg-paper2 sm:px-4"
                >
                  <span className="font-mono text-sm text-brass">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    <span className="block font-serif text-2xl font-medium leading-tight text-ink">
                      {resource.name}
                    </span>
                    <span className="mt-1.5 block max-w-2xl text-[0.95rem] leading-7 text-steel">
                      {resource.description}
                    </span>
                    <span className="mt-1.5 block font-mono text-[0.68rem] uppercase tracking-[0.16em] text-rosewood">
                      {resource.label} ↗
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-display text-2xl font-bold text-ink transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl leading-7 text-steel">
            Missing one?{" "}
            <Link
              href="/#suggest"
              className="font-semibold text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-rosewood"
            >
              Tell us who to add →
            </Link>{" "}
            No affiliation with any site above — just respect.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
