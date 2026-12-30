import Link from "next/link";

// Education first (Dec 28, 2026), Arranging promoted into the nav
// Dec 29, 2026 — January is when directors pick arrangers.
const navigationItems = [
  { label: "Learn", href: "/learn" },
  { label: "Writers", href: "/writers" },
  { label: "Directory", href: "/directory" },
  { label: "Teachers", href: "/teachers" },
  { label: "Arranging", href: "/write-with-us" },
  { label: "About", href: "/about" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b-[1.5px] border-ink bg-paper">
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-5 py-2.5 sm:px-6 sm:py-4 lg:px-8">
        <Link href="/" className="shrink-0 text-ink">
          <span className="block font-display text-base font-extrabold uppercase leading-[0.95] tracking-tight sm:text-xl">
            Percussion
            <br />
            Writing
          </span>
          <span className="mt-1 hidden font-mono text-[0.62rem] uppercase tracking-[0.18em] text-steel sm:block">
            For band directors
          </span>
        </Link>
        <nav aria-label="Site" className="hidden items-center gap-5 md:flex lg:gap-7">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap font-mono text-[0.75rem] font-medium uppercase tracking-[0.12em] text-ink underline-offset-4 transition-colors hover:text-rosewood hover:underline lg:text-[0.8rem] lg:tracking-[0.14em]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <nav
        aria-label="Site"
        className="mx-auto flex max-w-6xl flex-nowrap gap-x-3 overflow-x-auto px-4 pb-1.5 sm:px-6 md:hidden"
      >
        {navigationItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap py-1.5 font-mono text-[0.66rem] font-medium uppercase tracking-[0.08em] text-ink"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
