import { proofMetrics } from "@/lib/content";

export function HeroSection() {
  return (
    <section className="px-6 pb-18 pt-16 lg:px-8 lg:pb-24 lg:pt-22">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] border border-black/5 bg-[linear-gradient(135deg,rgba(255,255,255,0.86),rgba(247,244,236,0.92)_46%,rgba(231,237,230,0.84))] p-8 shadow-card sm:p-10 lg:p-12">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <p className="mb-6 inline-flex rounded-full border border-[#d5b57a] bg-[#f8efdf] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#7e5a1f]">
              Marching percussion arranging by Mark Saenz
            </p>
            <h1 className="max-w-4xl text-5xl font-extrabold tracking-[-0.06em] text-ink sm:text-6xl lg:text-[5.4rem]">
              DJAM Percussion
            </h1>
            <h2 className="mt-6 max-w-3xl text-2xl font-semibold tracking-[-0.04em] text-ink sm:text-3xl lg:text-[2.55rem]">
              Elite Marching Percussion Arranging
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-steel sm:text-xl">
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
                className="inline-flex items-center justify-center rounded-full border border-[#355a41]/20 bg-white/70 px-7 py-3 text-sm font-semibold text-ink transition hover:border-[#355a41]/50 hover:bg-white"
              >
                See Results
              </a>
            </div>
          </div>
          <div className="rounded-[2rem] border border-black/5 bg-[#111111] p-8 text-white shadow-card">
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
        <div className="mt-8 grid gap-4 border-t border-black/8 pt-6 md:grid-cols-3">
          {proofMetrics.map((metric) => (
            <div
              key={metric.value}
              className="rounded-[1.5rem] border border-black/5 bg-white/55 px-5 py-5"
            >
              <p className="text-lg font-bold tracking-[-0.03em] text-ink">{metric.value}</p>
              <p className="mt-2 text-sm leading-6 text-steel">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
