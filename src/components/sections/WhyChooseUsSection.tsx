"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Handshake, Phone } from "lucide-react";
import {
  CLINIC_INFO,
  WHY_CHOOSE_FEATURES,
  WHY_CHOOSE_SECTION_COPY,
} from "@/data/clinic";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import {
  MotionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionWrapper";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function WhyChooseUsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      className="bg-porcelain scroll-mt-24 border-y border-border-warm/80 py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-[0.75in]">
        {/* Split Layout: Photo left, Heading + Cards right */}
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Side: Consultation Photo + Overlapping Equipment Photo with Parallax */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{
              duration: prefersReducedMotion ? 0.25 : 0.65,
              ease: EASE,
            }}
            className="relative order-2 lg:order-1 lg:col-span-5"
          >
            <ParallaxImage
              src="/images/Dentist’s Eye View at Work.png"
              alt="Dentist speaking reassuringly with a smiling patient during a calm dental consultation"
              sizes="(max-width: 1024px) 100vw, 42vw"
              offset={20}
              containerClassName="aspect-[4/4.4] w-full rounded-[2rem] border border-border-warm shadow-[0_24px_54px_-24px_rgba(53,35,21,0.25)]"
            />

            {/* Secondary Clinical Environment Inset */}
            <div className="mt-4 flex items-center gap-4 rounded-2xl border border-border-warm bg-cream p-3 sm:absolute sm:-right-5 sm:-bottom-6 sm:mt-0 sm:w-56 sm:flex-col sm:items-stretch sm:gap-2 sm:border-4 sm:border-white sm:bg-white sm:p-2 sm:shadow-[0_20px_42px_-16px_rgba(53,35,21,0.28)]">
              <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-beige sm:h-28 sm:w-full">
                <Image
                  src="/images/dental-equipment.jpg"
                  alt="Clean clinical dental unit prepared for comfortable patient care"
                  fill
                  loading="lazy"
                  sizes="224px"
                  className="object-cover"
                />
              </div>
              <p className="text-xs font-semibold text-brown sm:px-1 sm:pb-0.5 sm:text-center">
                Calm, Clean Environment
              </p>
            </div>
          </motion.div>

          {/* Right Side: Heading + Four Patient-Care Feature Cards */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <MotionWrapper>
              <SectionHeading
                eyebrow={WHY_CHOOSE_SECTION_COPY.eyebrow}
                title={WHY_CHOOSE_SECTION_COPY.heading}
                description={WHY_CHOOSE_SECTION_COPY.description}
              />
            </MotionWrapper>

            <StaggerContainer
              staggerDelay={0.08}
              className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {WHY_CHOOSE_FEATURES.map((feature) => (
                <StaggerItem key={feature.id} className="h-full">
                  <FeatureCard item={feature} variant="cream" compact />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>

        {/* Highlighted Partnership Banner */}
        <MotionWrapper delay={0.12} className="mt-8 lg:mt-10">
          <div className="relative overflow-hidden rounded-[2rem] border border-yellow/25 bg-brown p-7 text-cream shadow-[0_28px_60px_-24px_rgba(43,29,18,0.45)] sm:p-9 lg:p-11">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-yellow/70 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-yellow/18 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-teal/20 blur-3xl"
            />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-cream/20 bg-white p-1.5 shadow-sm">
                  <Image
                    src="/images/Jaffna Dental Clinic Mascot Logo.png"
                    alt="Jaffna Dental Clinic emblem"
                    width={64}
                    height={64}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-white/5 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-yellow uppercase">
                    <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Trusted Clinical Collaboration</span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-cream sm:text-3xl">
                    {CLINIC_INFO.partnerBannerHeading}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-cream/80 sm:text-base">
                    {CLINIC_INFO.partnerBannerText}
                  </p>
                </div>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-yellow px-6 py-3.5 text-sm font-semibold text-brown shadow-xs transition-colors hover:bg-yellow-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {CLINIC_INFO.phoneDisplay}</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:border-yellow hover:text-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow"
                >
                  <span>Visit Our Clinic</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
