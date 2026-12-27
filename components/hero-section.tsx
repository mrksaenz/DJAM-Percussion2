import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="px-6 pb-14 pt-12 lg:px-8 lg:pb-20 lg:pt-16">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-black/5 shadow-card ring-1 ring-white/25">
        <div className="absolute inset-0">
          <Image
            src="/photo-brass-bell.jpg"
            alt="Marching band brass bell reflecting the field"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(10,10,10,0.8),rgba(10,10,10,0.5)_45%,rgba(10,10,10,0.34)_70%,rgba(245,241,232,0.34)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_24%,rgba(255,201,127,0.34),transparent_18%),radial-gradient(circle_at_22%_18%,rgba(63,112,76,0.18),transparent_24%)]" />
        </div>
        <div className="relative p-8 sm:p-10 lg:p-12">
          <p className="inline-flex rounded-full border border-[#d5b57a] bg-[#f8efdf] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#7e5a1f]">
            Writers Worth Knowing
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-extrabold tracking-[-0.05em] text-white sm:text-6xl lg:text-[4.6rem] lg:leading-[1.02]">
            Great percussion writing deserves an audience.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white sm:text-xl">
            Features and a directory of marching &amp; indoor percussion
            writers worth knowing — researched and written by a working
            arranger, because good writing should be easy to find.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/writers"
              className="inline-flex items-center justify-center rounded-full bg-ink px-7 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(17,17,17,0.22)] transition hover:bg-black"
            >
              Meet the writers
            </Link>
            <Link
              href="/write-with-us"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-7 py-3 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/20"
            >
              Need a book written?
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
