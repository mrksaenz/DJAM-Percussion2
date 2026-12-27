import type { Metadata } from "next";
import { FacebookEmbedSection } from "@/components/facebook-embed-section";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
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
    "We research the best marching and indoor percussion writing sites, feature the writers behind great books, and teach directors what to look for. Oh, by the way — we write for schools too.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <SiteBackdrop />
      <Header />
      <HeroSection />
      <LatestFeatureSection />
      <DirectoryHighlightsSection />
      <StartHereSection />
      <ArrangingStripSection />
      <FacebookEmbedSection />
      <Footer />
    </main>
  );
}
