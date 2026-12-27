import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SiteBackdrop } from "@/components/site-backdrop";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy | Percussion Writing",
  description:
    "How Percussion Writing by Mark Saenz handles the information band directors and schools share through this site.",
  alternates: { canonical: "/privacy" },
};

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-12 text-2xl font-bold tracking-[-0.04em] text-ink">
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-lg leading-8 text-steel">{children}</p>;
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen">
      <SiteBackdrop />
      <Header />
      <article className="px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold tracking-[-0.05em] text-ink sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm font-medium text-steel">
            Percussion Writing by Mark Saenz &middot; El Paso, Texas &middot;
            Last updated December 17, 2026
          </p>

          <P>
            Percussion Writing is a custom marching percussion arranging
            service for high school and middle school band programs. This
            page explains what information this website collects and how it
            is used.
          </P>

          <H2>What we collect</H2>
          <P>
            When you send a quote request, the form collects your name, your
            school or program, your email address, and your message. We use
            that information only to reply to you about your request.
          </P>

          <H2>How the form is delivered</H2>
          <P>
            Quote requests are sent through FormSubmit, a form delivery
            service, which passes your message to Mark Saenz by email.
          </P>

          <H2>Analytics</H2>
          <P>
            This site uses PostHog to count visits and see which pages are
            useful. It does not record your screen or keystrokes, and we do
            not use it to build advertising profiles.
          </P>

          <H2>Hosting</H2>
          <P>
            The site is hosted on Vercel, which keeps standard server logs
            such as IP addresses and browser type to run and secure the site.
          </P>

          <H2>What we don&apos;t do</H2>
          <P>
            We do not sell, rent, or share your information with advertisers.
            This site has no user accounts and does not knowingly collect
            information from students.
          </P>

          <H2>Contact</H2>
          <P>
            For questions about this policy or to ask us to delete your
            information, email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-[#7e5a1f] underline decoration-[#f1c97f]/50 underline-offset-4 hover:decoration-[#c08c2e]"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            or use the{" "}
            <Link
              href="/write-with-us#contact"
              className="font-semibold text-[#7e5a1f] underline decoration-[#f1c97f]/50 underline-offset-4 hover:decoration-[#c08c2e]"
            >
              contact form
            </Link>
            .
          </P>
        </div>
      </article>
      <Footer />
    </main>
  );
}
