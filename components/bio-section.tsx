import Image from "next/image";

import { bioParagraphs } from "@/lib/content";

export function BioSection() {
  return (
    <section
      id="bio"
      className="relative overflow-hidden border-t border-black/5 px-6 py-20 lg:px-8 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(255,200,118,0.18),transparent_22%),radial-gradient(circle_at_88%_20%,rgba(74,123,88,0.14),transparent_18%),linear-gradient(180deg,rgba(255,255,255,0.18),rgba(255,255,255,0.04))]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            Biography
          </p>
          <h2 className="mt-4 max-w-md text-4xl font-bold tracking-[-0.05em] text-ink sm:text-5xl">
            Experience Grounded in Teaching and Performance
          </h2>
          <div className="mt-8 flex items-center gap-3 text-sm text-steel">
            <span className="h-px w-12 bg-gradient-to-r from-[#c08c2e] to-transparent" />
            <span>Educator. Arranger. Performer.</span>
          </div>
          <figure className="mt-10 max-w-xs">
            <div className="overflow-hidden rounded-[1.75rem] border border-black/5 shadow-card">
              <Image
                src="/photo-mark-saenz.jpg"
                alt="Mark Saenz, percussion arranger and educator"
                width={900}
                height={900}
                className="h-auto w-full object-cover opacity-95"
              />
            </div>
            <figcaption className="mt-4 text-center text-sm font-medium text-steel">
              Mark Saenz, Percussion Arranger &amp; Educator
            </figcaption>
          </figure>
        </div>
        <div className="relative rounded-[2rem] border border-black/6 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(247,245,239,0.96))] p-8 shadow-card backdrop-blur-sm sm:p-10">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f1c97f] to-transparent"
          />
          <div className="absolute right-6 top-6 flex gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#f1c97f]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#4f7a5a]/70" />
          </div>
          <div className="mb-8 grid gap-4 border-b border-black/6 pb-6 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/80 px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7e5a1f]">
                District Leadership
              </p>
              <p className="mt-2 text-sm leading-6 text-steel">EPISD Instrumental Music Facilitator</p>
            </div>
            <div className="rounded-2xl bg-white/80 px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#355a41]">
                Higher Education
              </p>
              <p className="mt-2 text-sm leading-6 text-steel">Adjunct Percussion Professor at UTEP</p>
            </div>
            <div className="rounded-2xl bg-white/80 px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7e5a1f]">
                Performance
              </p>
              <p className="mt-2 text-sm leading-6 text-steel">El Paso Symphony Orchestra percussion section</p>
            </div>
          </div>
          <div className="space-y-6">
            {bioParagraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={`text-lg leading-8 ${index === 0 ? "font-medium text-ink" : "text-steel"}`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
