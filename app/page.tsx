import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import IntroSequence from "@/components/sections/IntroSequence";
import { MobileHomeExperience } from "@/components/sections/MobileHomeExperience";
import { DesktopHomeExperience } from "@/components/sections/DesktopHomeExperience";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent text-zinc-100 selection:bg-[#7042FF] selection:text-white relative">
      {/* Fixed Sticky Header */}
      <Navbar />

      {/* 3.1 Hero Intro Scroll Sequence */}
      <IntroSequence />

      {/* Mobile Compact Experience (< md) */}
      <div className="md:hidden">
        <MobileHomeExperience />
      </div>

      {/* Desktop Experience (>= md, _private/desktop ui layout + nebula stardust + cursor + full workflow/data) */}
      <div className="hidden md:block">
        <DesktopHomeExperience />

        {/* Sections 3.6 (Testimonials), 3.7 (Homepage Insights), and 11 (AI) are hidden per SRS v0.2 N/A */}

        {/* Pre-Footer Call to Action (3D CosmicHorizon3D + interactive ENQUIRE compass + marquee) */}
        <ClosingCTA />
      </div>

      {/* Responsive Footer (Mobile collapsible < md, Desktop mega >= md) */}
      <Footer />
    </main>
  );
}
