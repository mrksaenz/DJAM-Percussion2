import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { InsightsSection } from "@/components/insights-section";
import { SiteBackdrop } from "@/components/site-backdrop";

export const metadata: Metadata = {
  title: "Insights & Process",
  description:
    "Practical, teacher-focused articles on percussion arranging: tailoring books to ensembles, collaborating with directors, and choosing the right book for any level.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <main className="min-h-screen">
      <SiteBackdrop />
      <Header />
      <InsightsSection />
      <Footer />
    </main>
  );
}
