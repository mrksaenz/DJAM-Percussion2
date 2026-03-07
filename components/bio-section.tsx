import { bioParagraphs } from "@/lib/content";

export function BioSection() {
  return (
    <section id="bio" className="border-t border-black/5 px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            Biography
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl">
            Experience Grounded in Teaching and Performance
          </h2>
        </div>
        <div className="rounded-[2rem] border border-white/12 bg-white/10 p-8 shadow-card backdrop-blur-sm">
          <div className="space-y-6">
            {bioParagraphs.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-8 text-white/80">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
