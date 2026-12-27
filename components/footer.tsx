import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/contact";

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-[rgba(255,255,255,0.78)] px-6 py-8 backdrop-blur-sm lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-steel sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-ink">Percussion Writing by Mark Saenz</p>
          <p>
            Writers worth knowing, guides for directors &middot; custom
            arranging &middot; El Paso, Texas
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/writers" className="transition-colors hover:text-ink">
            Writers
          </Link>
          <Link href="/learn" className="transition-colors hover:text-ink">
            Learn
          </Link>
          <Link href="/insights" className="transition-colors hover:text-ink">
            Insights
          </Link>
          <Link href="/write-with-us" className="transition-colors hover:text-ink">
            Write With Us
          </Link>
          <Link href="/about" className="transition-colors hover:text-ink">
            About
          </Link>
          <Link
            href="/write-with-us#contact"
            className="transition-colors hover:text-ink"
          >
            Request a Quote
          </Link>
          <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-ink">
            {CONTACT_EMAIL}
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61597084950218"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            Facebook
          </a>
          <Link href="/privacy" className="transition-colors hover:text-ink">
            Privacy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
