import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/contact";

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-[rgba(255,255,255,0.78)] px-6 py-8 backdrop-blur-sm lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-steel sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-ink">Percussion Writing by Mark Saenz</p>
          <p>Custom marching percussion arranging &middot; El Paso, Texas</p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-1">
          <Link href="/#contact" className="transition-colors hover:text-ink">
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
