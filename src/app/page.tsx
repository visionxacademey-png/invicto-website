import SpotlightBanner from "@/components/home/SpotlightBanner";
import HeroTabsShowcase from "@/components/home/HeroTabsShowcase";
import LatestHighlights from "@/components/home/LatestHighlights";
import GrowthPillarsSection from "@/components/home/GrowthPillarsSection";
import AboutStatsSection from "@/components/home/AboutStatsSection";
import RecognitionAndTestimonials from "@/components/home/RecognitionAndTestimonials";
import CaseStudiesSection from "@/components/home/CaseStudiesSection";
import CareerCollageSection from "@/components/home/CareerCollageSection";

export default function HomePage() {
  return (
    <div className="w-full">
      <SpotlightBanner />
      <HeroTabsShowcase />
      <LatestHighlights />
      <GrowthPillarsSection />
      <AboutStatsSection />
      <RecognitionAndTestimonials />
      <CaseStudiesSection />
      <CareerCollageSection />
    </div>
  );
}
