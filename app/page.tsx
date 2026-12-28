"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import type { SectionView } from "@/components/Navigation";

export default function Home() {
  const [activeView, setActiveView] = useState<SectionView>("home");

  const handleSelectView = (view: SectionView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  if (activeView === "home") {
    return (
      <main className="h-screen w-full max-w-full overflow-hidden">
        <Hero onSelectSection={handleSelectView} />
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full max-w-full overflow-x-hidden relative">
      {/* Minimal Floating Back Button (No Header Bar / No Options) */}
      <button
        type="button"
        onClick={() => handleSelectView("home")}
        aria-label="Back to home"
        className="fixed top-4 left-4 sm:top-6 sm:left-6 z-50 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-cyan-400/35 text-xs sm:text-sm font-display font-semibold text-cyan-300 hover:text-white hover:border-cyan-300 transition-all cursor-pointer"
      >
        <span>←</span>
        <span>Back</span>
      </button>

      {activeView === "services" && <Services />}
      {activeView === "about" && <About />}
      {activeView === "testimonials" && <Testimonials />}
      {activeView === "contact" && <Contact />}
    </main>
  );
}
