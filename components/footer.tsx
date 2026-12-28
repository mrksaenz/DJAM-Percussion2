import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/contact";
import { writers } from "@/lib/writers";

// Field-green footer. Arranging lives here, quiet, one row — the shop in
// the back of the library (Dec 28, 2026).
export function Footer() {
  const names = [...writers.map((w) => w.name), "Mark Saenz"];
  return (
    <footer className="overflow-hidden bg-field text-tape">
      <div className="staff-lines-light" aria-hidden="true" />
      <div className="overflow-hidden border-b border-tape/15 py-3" aria-hidden="true">
        <div className="names-marquee flex w-max gap-10 whitespace-nowrap font-mono text-[0.72rem] uppercase tracking-[0.2em] text-tape/70">
          {[...names, ...names].map((name, i) => (
            <span key={`${name}-${i}`}>{name} ·</span>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="font-serif text-2xl italic leading-snug">
              Great beats. Great teachers.
            </p>
            <p className="mt-3 text-sm leading-6 text-tape/75">
              A field guide for band directors, kept by Mark Saenz in El
              Paso, Texas. Writers and teachers first.
            </p>
            <p className="mt-4 text-sm text-tape/75">
              Looking for an arranger?{" "}
              <Link
                href="/write-with-us"
                className="font-semibold text-tape underline decoration-brass underline-offset-4 hover:decoration-tape"
              >
                We also write for schools →
              </Link>
            </p>
          </div>
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-10 gap-y-2.5 font-mono text-[0.78rem] uppercase tracking-[0.14em]"
          >
            <Link href="/learn" className="py-1 hover:text-brass">Learn</Link>
            <Link href="/writers" className="py-1 hover:text-brass">Writers</Link>
            <Link href="/directory" className="py-1 hover:text-brass">Directory</Link>
            <Link href="/teachers" className="py-1 hover:text-brass">Teachers</Link>
            <Link href="/resources" className="py-1 hover:text-brass">Resources</Link>
            <Link href="/about" className="py-1 hover:text-brass">About</Link>
            <Link href="/#suggest" className="py-1 hover:text-brass">Suggest someone</Link>
            <Link href="/write-with-us" className="py-1 hover:text-brass">Arranging</Link>
            <a
              href="https://www.facebook.com/profile.php?id=61597084950218"
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 hover:text-brass"
            >
              Facebook
            </a>
            <Link href="/privacy" className="py-1 hover:text-brass">Privacy</Link>
          </nav>
        </div>
        <p className="mt-10 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-tape/55">
          Percussion Writing · El Paso, TX ·{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline-offset-4 hover:underline">
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
      <div
        aria-hidden="true"
        className="select-none px-2 text-center font-display text-[13.5vw] font-black uppercase leading-[0.78] tracking-tight text-tape/10"
      >
        Percussion
      </div>
    </footer>
  );
}
