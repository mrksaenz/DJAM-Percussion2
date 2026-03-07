import { differencePoints } from "@/lib/content";

export function AboutSection() {
  return (
    <section id="about" className="border-t border-black/5 px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            About / Approach
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
            The DJAM Difference
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {differencePoints.map((point) => (
            <article
              key={point}
              className="rounded-[1.75rem] border border-black/5 bg-white/80 p-7 shadow-card"
            >
              <p className="text-base leading-7 text-steel">{point}</p>
            </article>
          ))}
          <article className="rounded-[1.75rem] bg-ink p-7 text-white shadow-card">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
              Mark Saenz
            </p>
            <blockquote className="mt-8 text-xl font-semibold leading-8 tracking-[-0.03em]">
              &quot;My goal is to unlock what&apos;s special about your students and help your
              band thrive together.&quot;
            </blockquote>
          </article>
        </div>
      </div>
    </section>
  );
}
