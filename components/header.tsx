import { navigationItems } from "@/lib/content";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#" className="text-sm font-semibold tracking-[0.22em] text-ink uppercase">
          DJAM Percussion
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
        </nav>
        <a
          href="#contact"
          className="rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-ink transition hover:border-black hover:bg-black hover:text-white"
        >
          Let&apos;s Talk
        </a>
      </div>
    </header>
  );
}
