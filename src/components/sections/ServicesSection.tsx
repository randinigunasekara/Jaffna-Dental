"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Handshake } from "lucide-react";
import {
  ADDITIONAL_SERVICES,
  FEATURED_SERVICES,
  SERVICES_SECTION_COPY,
} from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TreatmentCard } from "@/components/ui/TreatmentCard";
import {
  MotionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionWrapper";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ServicesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="bg-sunlit-cream scroll-mt-24 py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-[0.75in]">
        <MotionWrapper>
          <SectionHeading
            eyebrow={SERVICES_SECTION_COPY.eyebrow}
            title={SERVICES_SECTION_COPY.heading}
            description={SERVICES_SECTION_COPY.description}
          />
        </MotionWrapper>

        {/* Two Large Alternating Featured Treatment Showcases */}
        <div className="mt-8 space-y-6 lg:space-y-8">
          {FEATURED_SERVICES.map((showcase, index) => {
            const isReversed = index % 2 === 1;

            return (
              <motion.article
                key={showcase.id}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: prefersReducedMotion ? 0.25 : 0.65,
                  ease: EASE,
                }}
                className="overflow-hidden rounded-[2rem] border border-border-warm/90 bg-white/95 p-6 shadow-[0_20px_50px_-26px_rgba(43,29,18,0.16)] backdrop-blur-xs transition-colors duration-300 hover:border-yellow/75 sm:p-8 lg:p-10"
              >
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Primary Treatment Image */}
                  <div
                    className={cn(
                      "relative lg:col-span-6",
                      isReversed && "lg:order-2"
                    )}
                  >
                    <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-[1.5rem] border border-border-warm bg-beige">
                      <Image
                        src={showcase.primaryImage.src}
                        alt={showcase.primaryImage.alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brown/20 via-transparent to-transparent" />
                      <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-white/92 px-3.5 py-1.5 text-xs font-semibold text-brown shadow-2xs backdrop-blur-sm">
                        <Handshake
                          className="h-3.5 w-3.5 text-teal"
                          aria-hidden="true"
                        />
                        {showcase.partnerLabel}
                      </span>
                    </div>

                  </div>

                  {/* Editorial Content Column */}
                  <div
                    className={cn(
                      "lg:col-span-6",
                      isReversed ? "lg:order-1 lg:pr-4" : "lg:pl-4"
                    )}
                  >
                    <span className="inline-block rounded-full bg-teal/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-teal">
                      {showcase.tag}
                    </span>

                    <h3 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-brown sm:text-[2.15rem] sm:leading-tight">
                      {showcase.title}
                    </h3>

                    <p className="mt-4 text-base leading-relaxed text-muted">
                      {showcase.description}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-brown/80">
                      {showcase.secondaryNote}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {showcase.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-2.5 text-sm font-medium text-brown"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-teal"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <a
                        href="#contact"
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-yellow px-7 py-3.5 text-sm font-semibold text-brown shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-yellow-hover hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:w-auto"
                      >
                        <span>{showcase.ctaLabel}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Additional Dental Services Grid (6 Image Cards) */}
        <div className="mt-8 pt-2 lg:mt-12">
          <MotionWrapper>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">
                  EVERYDAY &amp; PREVENTIVE CARE
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-brown sm:text-3xl">
                  Additional Dental Services
                </h3>
              </div>
              <p className="max-w-md text-sm text-muted">
                Thoughtful general, preventive, and consultation services for
                patients of all ages.
              </p>
            </div>
          </MotionWrapper>

          <StaggerContainer
            staggerDelay={0.07}
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {ADDITIONAL_SERVICES.map((service) => (
              <StaggerItem key={service.id} className="h-full">
                <TreatmentCard service={service} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
