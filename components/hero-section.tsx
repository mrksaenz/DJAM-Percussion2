export function HeroSection() {
  return (
    <section className="px-6 pb-16 pt-20 lg:px-8 lg:pb-24 lg:pt-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
        <div>
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.28em] text-steel">
            Marching percussion arranging by Mark Saenz
          </p>
          <h1 className="max-w-4xl text-5xl font-extrabold tracking-[-0.05em] text-ink sm:text-6xl lg:text-8xl">
            DJAM Percussion
          </h1>
          <h2 className="mt-6 max-w-3xl text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl lg:text-4xl">
            Elite Marching Percussion Arranging
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-steel sm:text-xl">
            Custom battery &amp; front ensemble books for every level-unwavering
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
              href="#insights"
              className="inline-flex items-center justify-center rounded-full border border-black/10 px-7 py-3 text-sm font-semibold text-ink transition hover:border-black"
            >
              See Insights
            </a>
          </div>
        </div>
        <div className="rounded-[2rem] border border-black/5 bg-white/70 p-8 shadow-card">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-steel">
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
              <p className="text-4xl font-bold tracking-[-0.04em] text-ink">Substance-led</p>
              <p className="mt-2 text-sm leading-6 text-steel">
                Clear orchestration, real educational value, and writing shaped around your ensemble&apos;s voice.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
