import Image from "next/image";
import Link from "next/link";

// Hero: Mark's front-ensemble photo (Drive library, Dec 28, 2026),
// huge type, one text link. Photo is embedded in an SVG wrapper because
// the GitHub connector push carries text only; swap for the plain JPG
// when binary upload is available.
export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-field text-tape">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-front-ensemble.svg"
          alt="Front ensemble set up in an arena"
          fill
          priority
          sizes="100vw"
          unoptimized
          className="photo-grade object-cover object-[68%_center]"
        />
        <div className="absolute inset-0 bg-field/55" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(23,20,16,0.72),rgba(23,20,16,0.28)_55%,rgba(23,20,16,0.05))]" />
      </div>
      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.22em] text-tape/85">
          A field guide for band directors — El Paso, TX
        </p>
        <h1 className="mt-5 font-display text-[clamp(2.9rem,11vw,6.5rem)] font-black uppercase leading-[0.92] tracking-tight">
          Great beats.
          <br />
          Great teachers.
        </h1>
        <p className="mt-6 max-w-xl font-serif text-xl italic leading-8 text-tape/95 sm:text-2xl sm:leading-9">
          Celebrating the people who write marching percussion — and the
          teachers who bring it to life.
        </p>
        <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          <Link
            href="/learn"
            className="py-1 font-mono text-[0.85rem] font-medium uppercase tracking-[0.16em] text-tape underline decoration-brass decoration-2 underline-offset-8 transition hover:decoration-tape"
          >
            Start with Learn →
          </Link>
          <Link
            href="/writers"
            className="py-1 font-mono text-[0.85rem] font-medium uppercase tracking-[0.16em] text-tape/85 underline decoration-tape/40 underline-offset-8 transition hover:text-tape hover:decoration-tape"
          >
            Meet the writers
          </Link>
        </p>
        <span className="tape-label mt-12" style={{ transform: "rotate(1.5deg)" }}>
          Writers Worth Knowing — 2027
        </span>
      </div>
    </section>
  );
}
