import Link from "next/link";

// Education first, shop last (Dec 28, 2026): Learn leads, Arranging is a
// quiet footer link, and there is no quote button in the header.
const navigationItems = [
  { label: "Learn", href: "/learn" },
  { label: "Writers", href: "/writers" },
  { label: "Directory", href: "/directory" },
  { label: "Teachers", href: "/teachers" },
  { label: "About", href: "/about" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b-[1.5px] border-ink bg-paper">
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-5 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0 text-ink">
          <span className="block font-display text-lg font-extrabold uppercase leading-[0.95] tracking-tight sm:text-xl">
            Percussion
            <br />
            Writing
          </span>
          <span className="mt-1 block font-mono text-[0.62rem] uppercase tracking-[0.18em] text-steel">
            For band directors
          </span>
        </Link>
        <nav aria-label="Site" className="hidden items-center gap-7 md:flex">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink underline-offset-4 transition-colors hover:text-rosewood hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <nav
        aria-label="Site"
        className="mx-auto flex max-w-6xl flex-wrap gap-x-5 gap-y-1 px-5 pb-3 sm:px-6 md:hidden"
      >
        {navigationItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap py-2.5 font-mono text-[0.78rem] font-medium uppercase tracking-[0.14em] text-ink"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
