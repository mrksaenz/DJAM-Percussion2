import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SiteBackdrop } from "@/components/site-backdrop";
import { getLearnGuide, learnGuides } from "@/lib/learn";

export function generateStaticParams() {
  return learnGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getLearnGuide(slug);
  if (!guide) return { title: "Learn" };
  return {
    title: `${guide.title} | Learn`,
    description: guide.description,
    alternates: { canonical: `/learn/${guide.slug}` },
  };
}

export default async function LearnGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getLearnGuide(slug);
  if (!guide) notFound();

  const others = learnGuides.filter((g) => g.slug !== guide.slug);

  return (
    <main className="min-h-screen">
      <SiteBackdrop />
      <Header />
      <article className="px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/learn"
            className="inline-flex text-sm font-semibold text-[#7e5a1f] underline decoration-[#f1c97f]/50 underline-offset-4 transition hover:decoration-[#c08c2e]"
          >
            &larr; All guides
          </Link>
          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            Learn · {guide.lens}
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-steel">
            {guide.description}
          </p>

          {guide.sections.map((section) => (
            <section key={section.heading} className="mt-12">
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-ink">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="text-lg leading-8 text-steel"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}

          <div className="mt-12 rounded-[2rem] border border-black/5 bg-white/85 p-8 shadow-card sm:p-10">
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-ink">
              Score-reading checklist
            </h2>
            <ul className="mt-5 space-y-3">
              {guide.checklist.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-base leading-7 text-steel"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#c08c2e]"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 rounded-[2rem] border border-black/5 bg-[linear-gradient(145deg,rgba(255,255,255,0.9),rgba(239,244,239,0.92))] p-8 shadow-card">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink">
              Now meet the writers.
            </h2>
            <p className="mt-3 text-base leading-7 text-steel">
              Our directory features marching and indoor percussion writers
              whose books hold up to exactly this kind of reading. And oh, by
              the way — we write for schools too.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/writers"
                className="inline-flex items-center justify-center rounded-full bg-ink px-7 py-3 text-sm font-semibold text-white transition hover:bg-black"
              >
                Writers worth knowing
              </Link>
              <Link
                href="/write-with-us"
                className="inline-flex items-center justify-center rounded-full border border-[#d7b26d] bg-[#f6ecda] px-7 py-3 text-sm font-semibold text-ink transition hover:border-[#c08c2e] hover:bg-[#efddb8]"
              >
                Write with us
              </Link>
            </div>
          </div>

          <nav className="mt-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-steel">
              More guides
            </p>
            <ul className="mt-3 space-y-2">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/learn/${other.slug}`}
                    className="text-base font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
                  >
                    {other.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </article>
      <Footer />
    </main>
  );
}
