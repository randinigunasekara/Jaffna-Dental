"use client";

import { ArrowRight } from "lucide-react";
import { ABOUT_HIGHLIGHTS, ABOUT_SECTION_COPY } from "@/data/clinic";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageGallery } from "@/components/ui/ImageGallery";
import { FeatureCard } from "@/components/ui/FeatureCard";
import {
  MotionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionWrapper";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-y border-border-warm/70 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1920px] px-4 sm:px-6 lg:px-[0.5in]">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left: Asymmetric Multi-Image Editorial Composition */}
          <div className="lg:col-span-6">
            <ImageGallery />
          </div>

          {/* Right: Editorial Story & Highlights */}
          <div className="lg:col-span-6">
            <MotionWrapper>
              <SectionHeading
                eyebrow={ABOUT_SECTION_COPY.eyebrow}
                title={ABOUT_SECTION_COPY.heading}
              />

              <div className="mt-5 space-y-4 text-base leading-relaxed text-muted sm:text-[1.03rem]">
                <p>{ABOUT_SECTION_COPY.paragraphOne}</p>
                <p>{ABOUT_SECTION_COPY.paragraphTwo}</p>
              </div>
            </MotionWrapper>

            {/* Three Supporting Visual Highlight Cards */}
            <StaggerContainer
              staggerDelay={0.08}
              className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3"
            >
              {ABOUT_HIGHLIGHTS.map((item) => (
                <StaggerItem key={item.id} className="h-full">
                  <FeatureCard item={item} variant="cream" compact />
                </StaggerItem>
              ))}
            </StaggerContainer>

            {/* Subtle Editorial CTA */}
            <MotionWrapper delay={0.18}>
              <div className="mt-8">
                <a
                  href="#services"
                  className="group inline-flex items-center gap-2 rounded-full border border-teal/30 bg-cream px-6 py-3 text-sm font-semibold text-brown transition-all duration-200 hover:border-teal hover:bg-teal hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                >
                  <span>{ABOUT_SECTION_COPY.ctaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </div>
    </section>
  );
}
