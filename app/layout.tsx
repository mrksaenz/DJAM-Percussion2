import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { PostHogInit } from "@/components/posthog-init";
import { AnalyticsEvents } from "@/components/analytics-events";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.percussionwriting.com"),
  title: {
    default: "Percussion Writing by Mark Saenz",
    template: "%s | Percussion Writing by Mark Saenz",
  },
  description:
    "Custom marching percussion arranging by Mark Saenz, a Texas percussion arranger and educator with 25+ years of writing experience. Hear real books, see real scores, and request a quote.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://www.percussionwriting.com/",
    siteName: "Percussion Writing by Mark Saenz",
    title: "Percussion Writing by Mark Saenz",
    description:
      "Custom marching percussion arranging by a Texas educator with 25+ years of writing experience. Hear real books, see real scores, and request a quote.",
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
    title: "Percussion Writing by Mark Saenz",
    description:
      "Custom marching percussion arranging by a Texas educator with 25+ years of writing experience.",
    images: ["/photo-brass-bell.jpg"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.percussionwriting.com/#mark-saenz",
      name: "Mark Saenz",
      jobTitle: "Percussion Arranger and Educator",
      url: "https://www.percussionwriting.com/",
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://www.percussionwriting.com/#service",
      name: "Percussion Writing by Mark Saenz",
      url: "https://www.percussionwriting.com/",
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
    <html lang="en" className={manrope.variable}>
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
