import Image from "next/image";
import { tailoredPoints } from "@/lib/content";

export function TailoredSection() {
  return (
    <section
      id="tailored"
      className="border-t border-black/5 px-6 py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
              Tailored Writing
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
              Written for the Group in Front of You
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-steel">
              No two programs get the same book. A percussion book only works
              when it fits the students playing it: their skill level, their
              instrumentation, their strengths, and the show around them. Yours
              is written for your group, not pulled off a shelf.
            </p>
            <div className="mt-10 rounded-[1.75rem] border border-black/5 bg-white/85 p-8 shadow-card">
              <p className="text-6xl font-extrabold tracking-[-0.05em] text-ink">
                25+
              </p>
              <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#7e5a1f]">
                Years writing marching percussion
              </p>
              <p className="mt-4 text-base leading-7 text-steel">
                Books written for programs at every level, from young groups
                finding their sound to state and national finalists, always
                with the students&apos; success as the measure.
              </p>
            </div>
            <div className="mt-6 overflow-hidden rounded-[1.75rem] border border-black/5 shadow-card">
              <Image
                src="/photo-bass-drum.jpg"
                alt="Bass drum and mallets ready for rehearsal"
                width={1600}
                height={1066}
                className="h-56 w-full object-cover opacity-90"
              />
            </div>
          </div>
          <div className="grid gap-5">
            {tailoredPoints.map((point, index) => (
              <article
                key={point.title}
                className="rounded-[1.75rem] border border-black/5 bg-white/80 p-7 shadow-card"
              >
                <div className="flex items-center gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7e5a1f]">
                    0{index + 1}
                  </p>
                  <span className="h-px flex-1 bg-gradient-to-r from-[#c08c2e]/50 to-transparent" />
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-ink">
                  {point.title}
                </h3>
                <p className="mt-2 text-base leading-7 text-steel">{point.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
