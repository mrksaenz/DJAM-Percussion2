import Link from "next/link";

const navigationItems = [
  { label: "Writers", href: "/writers" },
  { label: "Directory", href: "/directory" },
  { label: "Learn", href: "/learn" },
  { label: "Insights", href: "/insights" },
  { label: "Write With Us", href: "/write-with-us" },
  { label: "About", href: "/about" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/68 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-ink">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white/80 text-xs font-bold tracking-[0.2em] shadow-card">
            PW
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-[0.22em] uppercase">
              Percussion Writing
            </span>
            <span className="block text-[0.65rem] font-medium tracking-[0.14em] text-steel">
              by Mark Saenz
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-steel transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/write-with-us#contact"
          className="shrink-0 rounded-full border border-[#d7b26d] bg-[#f6ecda] px-4 py-2 text-sm font-semibold text-ink transition hover:border-[#c08c2e] hover:bg-[#efddb8]"
        >
          Get a quote
        </Link>
      </div>
      <nav
        aria-label="Site"
        className="mx-auto flex max-w-6xl flex-wrap gap-x-5 gap-y-1 px-6 pb-3 lg:hidden"
      >
        {navigationItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap py-1 text-sm font-medium text-steel transition-colors hover:text-ink"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
