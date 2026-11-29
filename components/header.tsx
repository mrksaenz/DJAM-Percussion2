import { navigationItems } from "@/lib/content";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/68 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="/" className="flex items-center gap-3 text-ink">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/80 text-xs font-bold tracking-[0.2em] shadow-card">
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
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-steel transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/#bio"
            className="text-sm font-medium text-steel transition-colors hover:text-ink"
          >
            Bio
          </a>
        </nav>
        <a
          href="/#contact"
          className="rounded-full border border-[#d7b26d] bg-[#f6ecda] px-4 py-2 text-sm font-semibold text-ink transition hover:border-[#c08c2e] hover:bg-[#efddb8]"
        >
          Let&apos;s Talk
        </a>
      </div>
    </header>
  );
}
