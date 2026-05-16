import { CursorGlow } from "@/components/animation/cursor-glow";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { InteractiveShowcaseSection } from "@/components/sections/interactive-showcase-section";
import { MotionSystemSection } from "@/components/sections/motion-system-section";
import { PerformanceSection } from "@/components/sections/performance-section";
import { ScrollChoreographySection } from "@/components/sections/scroll-choreography-section";
import { VectorPulseSection } from "@/components/sections/vector-pulse-section";
import { SiteHeader } from "@/components/ui/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <CursorGlow />
      <main>
        <HeroSection />
        <MotionSystemSection />
        <InteractiveShowcaseSection />
        <ScrollChoreographySection />
        <VectorPulseSection />
        <PerformanceSection />
        <FinalCtaSection />
      </main>
    </>
  );
}
