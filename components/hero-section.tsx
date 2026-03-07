import Image from "next/image";
import { proofMetrics } from "@/lib/content";

export function HeroSection() {
  return (
    <section className="px-6 pb-18 pt-16 lg:px-8 lg:pb-24 lg:pt-22">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-black/5 shadow-card">
        <div className="absolute inset-0">
          <Image
            src="/field-1.png"
            alt="Football stadium at sunrise"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(10,10,10,0.78),rgba(10,10,10,0.46)_38%,rgba(10,10,10,0.32)_60%,rgba(245,241,232,0.38)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_24%,rgba(255,201,127,0.34),transparent_18%),radial-gradient(circle_at_22%_18%,rgba(63,112,76,0.18),transparent_24%)]" />
        </div>
        <div className="relative bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] p-8 sm:p-10 lg:p-12">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <p className="mb-6 inline-flex rounded-full border border-[#d5b57a] bg-[#f8efdf] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#7e5a1f]">
              Marching percussion arranging by Mark Saenz
            </p>
            <h1 className="max-w-4xl text-5xl font-extrabold tracking-[-0.06em] text-white sm:text-6xl lg:text-[5.4rem]">
              DJAM Percussion
            </h1>
            <h2 className="mt-6 max-w-3xl text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl lg:text-[2.55rem]">
              Elite Marching Percussion Arranging
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/78 sm:text-xl">
              Custom battery &amp; front ensemble books for every level, unwavering
              quality, individualized for your program&apos;s unique sound.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-ink px-7 py-3 text-sm font-semibold text-white transition hover:bg-black"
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
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-[rgba(17,17,17,0.76)] p-8 text-white shadow-card backdrop-blur-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
              Built for real programs
            </p>
            <div className="mt-8 space-y-8">
              <div>
                <p className="text-4xl font-bold tracking-[-0.04em] text-white">Every level</p>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  Middle school, high school, competitive finalists, and growing programs alike.
                </p>
              </div>
              <div>
                <p className="text-4xl font-bold tracking-[-0.04em] text-white">Teacher-first</p>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  Collaboration that supports your season, your students, and your larger design goals.
                </p>
              </div>
              <div>
                <p className="text-4xl font-bold tracking-[-0.04em] text-white">Substance-led</p>
                <p className="mt-2 text-sm leading-6 text-white/70">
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
              className="rounded-[1.5rem] border border-white/10 bg-white/12 px-5 py-5 backdrop-blur-sm"
            >
              <p className="text-lg font-bold tracking-[-0.03em] text-white">{metric.value}</p>
              <p className="mt-2 text-sm leading-6 text-white/72">{metric.label}</p>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute bottom-8 right-8 hidden h-40 w-56 overflow-hidden rounded-[1.5rem] border border-white/15 shadow-card lg:block">
          <Image
            src="/field-2.png"
            alt="Wide view of football field at sunrise"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,17,0.08),rgba(17,17,17,0.22))]" />
        </div>
        </div>
      </div>
    </section>
  );
}
