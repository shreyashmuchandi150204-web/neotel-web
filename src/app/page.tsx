import React from "react";
import SiteShell from "@/components/SiteShell";
import HeroCarousel from "@/components/HeroCarousel";
import CommitmentSection from "@/components/CommitmentSection";
import ValuePlanSection from "@/components/ValuePlanSection";
import RevolutionSection from "@/components/RevolutionSection";
import GetReadySection from "@/components/GetReadySection";

export default function HomePage() {
  return (
    <SiteShell>
      {/* 1. Full-bleed dark-scrimmed hero + overlapping 3-column feature strip */}
      <HeroCarousel />
      {/* 2. Staggered 2-photo collage + floating badge + Welcome to Neotel split */}
      <CommitmentSection />
      {/* 3. Dark band: Discover Your Best Value Plan + nested white plan & app card */}
      <ValuePlanSection />
      {/* 4. Dark full-width 5G Plus Revolution banner */}
      <RevolutionSection />
      {/* 5. Clean white 3-column icon closing band */}
      <GetReadySection />
    </SiteShell>
  );
}
