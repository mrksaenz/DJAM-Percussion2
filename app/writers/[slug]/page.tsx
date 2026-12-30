import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SiteBackdrop } from "@/components/site-backdrop";
import {
  formatFeatureDate,
  getWriter,
  publishedWriters,
  specialtyLabels,
} from "@/lib/writers";

// Feature pages exist only for writers who have agreed to be featured and
// whose feature has published. Unconfirmed writers get no page at all.
export function generateStaticParams() {
  return publishedWriters().map((writer) => ({ slug: writer.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const writer = getWriter(slug);
  if (!writer || !writer.confirmed || writer.status !== "published")
    return { title: "Writers Worth Knowing" };
  return {
    title: `${writer.name} — ${writer.descriptor} | Writers Worth Knowing`,
    description: `${writer.name}, ${writer.descriptor}, featured by Percussion Writing in Writers Worth Knowing — great marching and indoor percussion writing, recognized.`,
    alternates: { canonical: `/writers/${writer.slug}` },
  };
}

function Section({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold tracking-[-0.03em] text-ink">
        {heading}
      </h2>
      <div className="mt-4 space-y-4 text-lg leading-8 text-steel">
        {children}
      </div>
    </section>
  );
}

export default async function WriterFeaturePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const writer = getWriter(slug);
  if (!writer || !writer.confirmed || writer.status !== "published")
    notFound();

  const published = publishedWriters();
  const index = published.findIndex((w) => w.slug === writer.slug);
  const prev = published[index - 1];
  const next = published[index + 1];

  return (
    <main className="min-h-screen">
      <SiteBackdrop />
      <Header />
      <article className="px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/writers"
            className="inline-flex text-sm font-semibold text-[#7e5a1f] underline decoration-[#f1c97f]/50 underline-offset-4 transition hover:decoration-[#c08c2e]"
          >
            &larr; Writers Worth Knowing
          </Link>
          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            {writer.featureDate
              ? `Featured ${formatFeatureDate(writer.featureDate)}`
              : "Featured writer"}
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
            {writer.name}
          </h1>
          <p className="mt-4 text-lg leading-8 text-steel">
            {writer.descriptor} · {writer.region}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {writer.specialties.map((specialty) => (
              <li
                key={specialty}
                className="rounded-full bg-[#ece9e1] px-3 py-1 text-xs font-semibold text-ink"
              >
                {specialtyLabels[specialty]}
              </li>
            ))}
          </ul>

          {writer.photo ? (
            <figure className="mt-10 overflow-hidden rounded-[1.75rem] border border-black/5 shadow-card">
              <Image
                src={writer.photo}
                alt={writer.name}
                width={1200}
                height={800}
                className="h-auto w-full object-cover"
              />
            </figure>
          ) : null}

          <>
              {writer.whyWeFeature ? (
                <Section heading="Why we're featuring them">
                  <p>{writer.whyWeFeature}</p>
                </Section>
              ) : null}
              {writer.theirSound ? (
                <Section heading="Their sound">
                  <p>{writer.theirSound}</p>
                </Section>
              ) : null}
              {writer.listen ? (
                <Section heading="One piece to hear">
                  <p>
                    <a
                      href={writer.listen.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
                    >
                      {writer.listen.title} ↗
                    </a>{" "}
                    — {writer.listen.note}
                  </p>
                </Section>
              ) : null}
              {writer.craftTip ? (
                <Section heading="One craft tip for directors">
                  <blockquote className="border-l-4 border-[#f1c97f] pl-5 text-ink">
                    {writer.craftTip}
                  </blockquote>
                </Section>
              ) : null}
              {writer.offering ? (
                <Section heading="Where to find them">
                  <p>{writer.offering}</p>
                </Section>
              ) : null}
              {writer.credits && writer.credits.length > 0 ? (
                <Section heading="Credits">
                  <ul className="list-disc space-y-1 pl-6">
                    {writer.credits.map((credit) => (
                      <li key={credit}>{credit}</li>
                    ))}
                  </ul>
                </Section>
              ) : null}
              <p className="mt-10 text-lg leading-8 text-steel">
                Find {writer.name} at{" "}
                <a
                  href={writer.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
                >
                  {writer.siteLabel} ↗
                </a>
                {writer.socialTag ? <> · {writer.socialTag}</> : null}.
              </p>
          </>

          <div className="mt-12 rounded-[2rem] border border-black/5 bg-[linear-gradient(145deg,rgba(255,255,255,0.9),rgba(239,244,239,0.92))] p-8 shadow-card">
            <p className="text-base leading-7 text-steel">
              Writers Worth Knowing is Percussion Writing&apos;s way of
              celebrating great writing in our activity. Judging a book for
              your program? Read{" "}
              <Link
                href="/learn"
                className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
              >
                what to look for
              </Link>
              . Looking for a custom book?{" "}
              <Link
                href="/write-with-us"
                className="font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
              >
                We also write for schools
              </Link>
              .
            </p>
          </div>

          <nav className="mt-10 flex flex-wrap justify-between gap-4 text-sm font-semibold">
            {prev ? (
              <Link
                href={`/writers/${prev.slug}`}
                className="text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
              >
                &larr; {prev.name}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/writers/${next.slug}`}
                className="text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
              >
                {next.name} &rarr;
              </Link>
            ) : null}
          </nav>
        </div>
      </article>
      <Footer />
    </main>
  );
}
