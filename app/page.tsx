import type { Metadata } from "next";
import { FacebookEmbedSection } from "@/components/facebook-embed-section";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { LegacyAnchorRedirect } from "@/components/legacy-anchor-redirect";
import { SuggestSection } from "@/components/suggest-section";
import {
  DirectoryPreviewSection,
  JudgesChairSection,
  LatestFeatureSection,
  LearnStartHereSection,
  QuietArrangingRow,
  ResourcesPreviewSection,
  TeachersPreviewSection,
  WritersSection,
} from "@/components/home-hub-sections";

export const metadata: Metadata = {
  title: "Percussion Writing — Great percussion writing deserves an audience",
  description:
    "A field guide for band directors: writers worth knowing, a directory of who writes marching percussion books, guides on what to look for, and teachers worth celebrating.",
  alternates: { canonical: "/" },
};

// Education-first order (Dec 28, 2026): hero, Learn, Writers, Directory,
// Teachers, Resources, suggest, judge's chair, Facebook embed, then one
// quiet arranging row. No arranger tile in the body.
export default function Home() {
  return (
    <main className="min-h-screen bg-paper">
      <LegacyAnchorRedirect />
      <Header />
      <HeroSection />
      <LearnStartHereSection />
      <LatestFeatureSection />
      <WritersSection />
      <DirectoryPreviewSection />
      <TeachersPreviewSection />
      <ResourcesPreviewSection />
      <SuggestSection />
      <JudgesChairSection />
      <FacebookEmbedSection />
      <QuietArrangingRow />
      <Footer />
    </main>
  );
}
