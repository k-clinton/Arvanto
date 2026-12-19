import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { WhoWeAreSection } from "@/components/home/WhoWeAreSection";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { SolutionsGrid } from "@/components/home/SolutionsGrid";
import { AdvisorySpotlight } from "@/components/home/AdvisorySpotlight";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { InsightsSection } from "@/components/home/InsightsSection";
import { VideoBanner } from "@/components/home/VideoBanner";
import { MethodologyFAQ } from "@/components/home/MethodologyFAQ";

export const metadata: Metadata = {
  title: "Business Advisory & Strategy Consulting in Kenya | Arvanto",
  description:
    "Strategy consulting and business advisory in Kenya and East Africa. Arvanto combines AI, data intelligence and transformation to create measurable value.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhoWeAreSection />
      <CapabilitiesSection />
      <SolutionsGrid />
      <AdvisorySpotlight />
      <TestimonialsSection />
      <InsightsSection />
      <VideoBanner />
      <MethodologyFAQ />
    </>
  );
}
