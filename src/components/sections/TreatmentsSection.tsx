"use client";

import type { TreatmentOption } from "@/data/clinic";
import {
  COMPACT_SERVICES,
  FEATURED_TREATMENTS,
  TREATMENTS_SECTION_COPY,
} from "@/data/treatments";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  MotionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionWrapper";
import {
  CompactServiceCard,
  FeaturedTreatmentCard,
} from "@/components/ui/TreatmentCard";

interface TreatmentsSectionProps {
  onSelectTreatment: (option: TreatmentOption) => void;
}

export function TreatmentsSection({
  onSelectTreatment,
}: TreatmentsSectionProps) {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-y border-border-warm/70 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <SectionHeading
            eyebrow={TREATMENTS_SECTION_COPY.eyebrow}
            title={TREATMENTS_SECTION_COPY.heading}
            description={TREATMENTS_SECTION_COPY.description}
          />
        </MotionWrapper>

        {/* Two Large Featured Treatment Cards */}
        <StaggerContainer className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {FEATURED_TREATMENTS.map((treatment) => (
            <StaggerItem key={treatment.id} className="h-full">
              <FeaturedTreatmentCard
                treatment={treatment}
                onSelectTreatment={onSelectTreatment}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Two Compact Preventive & Comfort Service Cards */}
        <StaggerContainer
          staggerDelay={0.08}
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {COMPACT_SERVICES.map((service) => (
            <StaggerItem key={service.id} className="h-full">
              <CompactServiceCard
                service={service}
                onSelectTreatment={onSelectTreatment}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
