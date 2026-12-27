import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SiteBackdrop } from "@/components/site-backdrop";
import { insightCards } from "@/lib/content";

export function generateStaticParams() {
  return insightCards.map((card) => ({ slug: card.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = insightCards.find((card) => card.slug === slug);
  return {
    title: post ? `${post.title} | Percussion Writing` : "Insights | Percussion Writing",
    description: post?.description,
  };
}

export default async function InsightPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = insightCards.find((card) => card.slug === slug);
  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <SiteBackdrop />
      <Header />
      <article className="px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/insights"
            className="inline-flex text-sm font-semibold text-[#7e5a1f] underline decoration-[#f1c97f]/50 underline-offset-4 transition hover:decoration-[#c08c2e]"
          >
            &larr; Back to Insights
          </Link>
          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            Insights &amp; Process
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#7e5a1f]">
            Mark Saenz &middot; Percussion Writing
          </p>
          <div className="mt-10 space-y-6 rounded-[2rem] border border-black/5 bg-white/85 p-8 shadow-card sm:p-10">
            {post.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-lg leading-8 text-steel">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-10 rounded-[2rem] border border-black/5 bg-[linear-gradient(145deg,rgba(255,255,255,0.9),rgba(239,244,239,0.92))] p-8 shadow-card">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink">
              Want this kind of writing for your program?
            </h2>
            <p className="mt-3 text-base leading-7 text-steel">
              Tell Mark about your students and your show, and get a quote for a
              book built around them.
            </p>
            <Link
              href="/write-with-us#contact"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#f1c97f] px-7 py-3 text-sm font-semibold text-ink transition hover:bg-[#e3b45b]"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
