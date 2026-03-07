import { testimonials } from "@/lib/content";

export function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="border-t border-black/5 bg-white/60 px-6 py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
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
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article
                key={`${testimonial.name}-${testimonial.school}`}
                className="flex h-full flex-col rounded-[1.75rem] border border-black/5 bg-canvas p-7 shadow-card"
              >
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
