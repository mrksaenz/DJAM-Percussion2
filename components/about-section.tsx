import { differencePoints } from "@/lib/content";

export function AboutSection() {
  return (
    <section id="about" className="border-t border-black/5 px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
              About / Approach
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
              The Percussion Writing Difference
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-steel">
            The goal is not just a stronger percussion book. It is a more coherent
            program, a more confident teaching process, and writing that lets your
            students sound like their best selves.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {differencePoints.map((point, index) => (
            <article
              key={point}
              className="group rounded-[1.75rem] border border-black/5 bg-white/80 p-7 shadow-card transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="mb-5 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7e5a1f]">
                0{index + 1}
                </p>
                <span className="h-2 w-2 rounded-full bg-[#4f7a5a]/50 transition-colors group-hover:bg-[#c08c2e]" />
              </div>
              <p className="text-base leading-7 text-steel">{point}</p>
            </article>
          ))}
          <article className="rounded-[1.75rem] border border-white/12 bg-[linear-gradient(160deg,rgba(255,255,255,0.9),rgba(239,244,239,0.92))] p-7 text-ink shadow-card">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7e5a1f]">
              Mark Saenz
            </p>
            <blockquote className="mt-8 text-xl font-semibold leading-8 tracking-[-0.03em] text-ink">
              &quot;My goal is to unlock what&apos;s special about your students and help your
              band thrive together.&quot;
            </blockquote>
          </article>
        </div>
      </div>
    </section>
  );
}
