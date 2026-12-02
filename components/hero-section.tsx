import Image from "next/image";
import { proofMetrics } from "@/lib/content";
import { HeroListen } from "@/components/hero-listen";

export function HeroSection() {
  return (
    <section className="px-6 pb-18 pt-16 lg:px-8 lg:pb-24 lg:pt-22">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-black/5 shadow-card ring-1 ring-white/25">
        <div className="absolute inset-0">
          <Image
            src="/photo-brass-bell.jpg"
            alt="Marching band brass bell reflecting the field"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(10,10,10,0.78),rgba(10,10,10,0.46)_38%,rgba(10,10,10,0.32)_60%,rgba(245,241,232,0.38)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_24%,rgba(255,201,127,0.34),transparent_18%),radial-gradient(circle_at_22%_18%,rgba(63,112,76,0.18),transparent_24%)]" />
        </div>
        <div className="relative bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] p-8 sm:p-10 lg:p-12">
        <div className="absolute right-8 top-8 hidden items-center gap-3 rounded-full border border-white/10 bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white shadow-[0_10px_24px_rgba(17,17,17,0.28)] lg:flex">
          <span className="h-2 w-2 rounded-full bg-[#f1c97f]" />
          Custom writing with director collaboration
        </div>
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <p className="mb-6 inline-flex rounded-full border border-[#d5b57a] bg-[#f8efdf] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#7e5a1f]">
              Marching percussion arranging by Mark Saenz
            </p>
            <h1 className="max-w-4xl text-5xl font-extrabold tracking-[-0.06em] text-white sm:text-6xl lg:text-[5.4rem]">
              Percussion Writing
            </h1>
            <h2 className="mt-6 max-w-3xl text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl lg:text-[2.55rem]">
              Elite Marching Percussion Arranging
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white sm:text-xl">
              Custom battery &amp; front ensemble books for every level, unwavering
              quality, individualized for your program&apos;s unique sound.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-ink px-7 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(17,17,17,0.22)] transition hover:bg-black"
              >
                Let&apos;s Talk
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center rounded-full border border-white/18 bg-white/10 px-7 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/16"
              >
                See Results
              </a>
            </div>
            <HeroListen />
          </div>
          <div className="rounded-[2rem] border border-white/35 bg-[rgba(255,255,255,0.9)] p-8 text-ink shadow-card backdrop-blur-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7e5a1f]">
              Built for real programs
            </p>
            <div className="mt-8 space-y-8">
              <div>
                <p className="text-4xl font-bold tracking-[-0.04em] text-ink">Every level</p>
                <p className="mt-2 text-sm leading-6 text-steel">
                  Middle school, high school, competitive finalists, and growing programs alike.
                </p>
              </div>
              <div>
                <p className="text-4xl font-bold tracking-[-0.04em] text-ink">Teacher-first</p>
                <p className="mt-2 text-sm leading-6 text-steel">
                  Collaboration that supports your season, your students, and your larger design goals.
                </p>
              </div>
              <div>
                <p className="text-4xl font-bold tracking-[-0.04em] text-ink">Tailored for you</p>
                <p className="mt-2 text-sm leading-6 text-steel">
                  Clear orchestration, real educational value, and writing shaped around your ensemble&apos;s voice.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 grid gap-4 border-t border-white/10 pt-6 md:grid-cols-3">
          {proofMetrics.map((metric) => (
            <div
              key={metric.value}
              className="rounded-[1.5rem] border border-white/35 bg-white/14 px-5 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-sm"
            >
              <p className="text-lg font-bold tracking-[-0.03em] text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.35)]">
                {metric.value}
              </p>
              <p className="mt-2 text-sm leading-6 text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.38)]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
