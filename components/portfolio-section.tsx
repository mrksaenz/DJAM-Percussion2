import Image from "next/image";
import { testimonials } from "@/lib/content";

export function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="relative overflow-hidden border-t border-black/5 bg-white/60 px-6 py-20 lg:px-8 lg:py-28"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src="/photo-trumpets-grass.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-[0.28]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.6),rgba(245,244,239,0.8))]" />
      </div>
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
              Portfolio / Social Proof
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
              Proven Results
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-steel">
              Experience with finalists, BOA/UIL, middle school, high school, and
              more — programs across Texas and New Mexico, developing and
              elite alike.
            </p>
            <div className="mt-8 inline-flex rounded-full border border-[#355a41]/15 bg-[#edf2ee] px-4 py-2 text-sm font-medium text-[#355a41]">
              Competitive insight with educational range
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {[
              ...testimonials,
              {
                name: "Programs across Texas and New Mexico",
                school: "Middle school through high school",
                quote: "",
              },
              {
                name: "Developing and elite programs",
                school: "Writing scaled to the students you have",
                quote: "",
              },
              {
                name: "Finalist-level and first-year groups",
                school: "BOA / UIL and local pathways",
                quote: "",
              },
            ].map((testimonial, index) => (
              <article
                key={`${testimonial.name}-${testimonial.school}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-black/5 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(245,244,239,0.98))] p-7 shadow-card transition-transform duration-300 hover:-translate-y-1"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#355a41] via-[#f1c97f] to-transparent opacity-70"
                />
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7e5a1f]">
                  {index === 0 ? "Client" : "Experience"}
                </p>
                <p className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-ink">
                  {testimonial.name}
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#355a41]/60 transition-colors group-hover:bg-[#c08c2e]" />
                  <p className="text-base leading-7 text-steel">{testimonial.school}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
