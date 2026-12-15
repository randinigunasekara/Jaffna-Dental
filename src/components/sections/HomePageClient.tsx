"use client";

import { useCallback, useState } from "react";
import type { TreatmentOption } from "@/data/clinic";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TreatmentsSection } from "@/components/sections/TreatmentsSection";
import { AboutClinicSection } from "@/components/sections/AboutClinicSection";
import { UpdatesSection } from "@/components/sections/UpdatesSection";
import { ContactSection } from "@/components/sections/ContactSection";

export function HomePageClient() {
  const [selectedTreatment, setSelectedTreatment] = useState<TreatmentOption>(
    "Routine Checkup & Tartar Removal"
  );

  const handleSelectTreatment = useCallback((option: TreatmentOption) => {
    setSelectedTreatment(option);
    const contactEl = document.getElementById("appointment-form");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-cream text-brown">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <TreatmentsSection onSelectTreatment={handleSelectTreatment} />
        <AboutClinicSection />
        <UpdatesSection />
        <ContactSection
          selectedTreatment={selectedTreatment}
          onTreatmentChange={setSelectedTreatment}
        />
      </main>
      <Footer />
    </div>
  );
}
