import type { Metadata } from "next";
import { FacebookEmbedSection } from "@/components/facebook-embed-section";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { LegacyAnchorRedirect } from "@/components/legacy-anchor-redirect";
import {
  ArrangingStripSection,
  DirectoryHighlightsSection,
  LatestFeatureSection,
  StartHereSection,
} from "@/components/home-hub-sections";
import { SiteBackdrop } from "@/components/site-backdrop";

export const metadata: Metadata = {
  title:
    "Percussion Writing — Writers Worth Knowing & Custom Arranging",
  description:
    "We research the best marching and indoor percussion writing sites, celebrate the writers behind great books, and teach directors what to look for — and we write custom books for schools too.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <SiteBackdrop />
      <LegacyAnchorRedirect />
      <Header />
      <HeroSection />
      <ArrangingStripSection />
      <LatestFeatureSection />
      <DirectoryHighlightsSection />
      <StartHereSection />
      <FacebookEmbedSection />
      <Footer />
    </main>
  );
}
