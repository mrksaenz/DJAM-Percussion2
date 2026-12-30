import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { PostHogInit } from "@/components/posthog-init";
import { AnalyticsEvents } from "@/components/analytics-events";

// Archivo (poster voice) + Newsreader (editorial serif) + Plex Mono
// (chart/tape labels). Three families, self-hosted by next/font.
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.percussionwriting.com"),
  title: {
    default: "Percussion Writing — Great percussion writing deserves an audience",
    template: "%s | Percussion Writing",
  },
  description:
    "A field guide for band directors: writers worth knowing, a directory of who writes marching percussion books, guides on what to look for, and teachers worth celebrating.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://www.percussionwriting.com/",
    siteName: "Percussion Writing",
    title: "Percussion Writing — Great percussion writing deserves an audience",
    description:
      "Celebrating the people who write marching percussion — and the teachers who bring it to life.",
    images: [
      {
        url: "/photo-brass-bell.jpg",
        width: 1600,
        height: 1066,
        alt: "Marching band brass bell reflecting the field",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Percussion Writing — Great percussion writing deserves an audience",
    description:
      "Writers worth knowing, guides for directors, teachers worth celebrating.",
    images: ["/photo-brass-bell.jpg"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.percussionwriting.com/#site",
      name: "Percussion Writing",
      url: "https://www.percussionwriting.com/",
      description:
        "Education-first hub for marching percussion writing: writers, directory, guides, and teacher spotlights for band directors.",
      publisher: { "@id": "https://www.percussionwriting.com/#mark-saenz" },
    },
    {
      "@type": "Person",
      "@id": "https://www.percussionwriting.com/#mark-saenz",
      name: "Mark Saenz",
      jobTitle: "Percussion Writer and Educator",
      url: "https://www.percussionwriting.com/about",
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://www.percussionwriting.com/#service",
      name: "Percussion Writing — Arranging",
      url: "https://www.percussionwriting.com/write-with-us",
      description:
        "Custom marching percussion arranging for battery and front ensemble, written to each program's students and show design.",
      founder: { "@id": "https://www.percussionwriting.com/#mark-saenz" },
      areaServed: { "@type": "AdministrativeArea", name: "Texas, United States" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${newsreader.variable} ${plexMono.variable}`}
    >
      <body>
        <PostHogInit />
        <AnalyticsEvents />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
