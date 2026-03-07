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
          src="/field-2.png"
          alt=""
          fill
          className="object-cover object-center opacity-[0.16]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(245,244,239,0.96))]" />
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
              more. Testimonials and samples available.
            </p>
            <div className="mt-8 inline-flex rounded-full border border-[#355a41]/15 bg-[#edf2ee] px-4 py-2 text-sm font-medium text-[#355a41]">
              Competitive insight with educational range
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <article
                key={`${testimonial.name}-${testimonial.school}`}
                className="flex h-full flex-col rounded-[1.75rem] border border-black/5 bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(245,244,239,0.96))] p-7 shadow-card"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7e5a1f]">
                  Testimonial 0{index + 1}
                </p>
                <p className="text-base leading-7 text-steel">{testimonial.quote}</p>
                <div className="mt-auto pt-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink">
                    {testimonial.name}
                  </p>
                  <p className="mt-2 text-sm text-steel">{testimonial.school}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
