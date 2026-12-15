"use client";

import { motion } from "framer-motion";
import {
  Handshake,
  MessageSquareText,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { APPROACH_PILLARS, CLINIC_INFO } from "@/data/clinic";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  MotionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionWrapper";

export function AboutClinicSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-cream py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left: Editorial Profile-Style Clinic Information Card */}
          <MotionWrapper className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2rem] border border-brown/10 bg-brown p-7 text-cream shadow-[0_24px_54px_-24px_rgba(53,35,21,0.45)] sm:p-9">
              {/* Subtle warm accent ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-teal/20 blur-2xl"
              />

              <div className="relative">
                {/* Identity Badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-cream/90">
                  <Handshake className="h-3.5 w-3.5 text-yellow" aria-hidden="true" />
                  <span>{CLINIC_INFO.name}</span>
                </div>

                {/* Doctor Identity */}
                <div className="mt-6">
                  <h2 className="font-serif text-3xl font-semibold tracking-tight text-cream sm:text-[2.1rem]">
                    {CLINIC_INFO.doctorName}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-cream/70">
                    {CLINIC_INFO.subtitle}
                  </p>
                </div>

                {/* Editorial Quotation */}
                <figure className="mt-7 rounded-2xl border border-cream/12 bg-white/[0.04] p-5 sm:p-6">
                  <Quote
                    className="h-6 w-6 text-yellow/90"
                    aria-hidden="true"
                  />
                  <blockquote className="mt-3 font-serif text-xl italic leading-relaxed text-cream sm:text-[1.35rem]">
                    &ldquo;{CLINIC_INFO.quote}&rdquo;
                  </blockquote>
                </figure>

                {/* Clinic Profile Metadata */}
                <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-cream/15 pt-6">
                  <div className="rounded-xl bg-white/[0.04] p-3.5">
                    <dt className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-cream/65 uppercase">
                      <Users className="h-3.5 w-3.5 text-yellow" aria-hidden="true" />
                      Community
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold text-cream sm:text-base">
                      {CLINIC_INFO.followersShort}
                    </dd>
                  </div>

                  <div className="rounded-xl bg-white/[0.04] p-3.5">
                    <dt className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-cream/65 uppercase">
                      <Sparkles className="h-3.5 w-3.5 text-yellow" aria-hidden="true" />
                      Specialty Focus
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold text-cream sm:text-base">
                      {CLINIC_INFO.specialtyFocus}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </MotionWrapper>

          {/* Right: Our Approach & Clinical Standards */}
          <div
            id="why-choose-us"
            className="scroll-mt-28 lg:col-span-7"
          >
            <MotionWrapper delay={0.08}>
              <SectionHeading
                eyebrow={CLINIC_INFO.approachLabel}
                title={CLINIC_INFO.approachHeading}
                description={CLINIC_INFO.approachDescription}
              />
            </MotionWrapper>

            <StaggerContainer className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {APPROACH_PILLARS.map((pillar) => {
                const Icon =
                  pillar.icon === "message" ? MessageSquareText : ShieldCheck;

                return (
                  <StaggerItem key={pillar.id} className="h-full">
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="flex h-full flex-col rounded-2xl border border-border-warm bg-white p-6 shadow-[0_10px_28px_-18px_rgba(53,35,21,0.16)] transition-shadow duration-300 hover:border-teal/35 hover:shadow-[0_18px_36px_-18px_rgba(53,35,21,0.22)] sm:p-7"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-teal">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 font-serif text-xl font-semibold text-brown">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                        {pillar.description}
                      </p>
                    </motion.div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {/* Subtle Partnership Context Note */}
            <MotionWrapper delay={0.18}>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border-warm bg-beige/75 px-5 py-4">
                <p className="text-sm text-brown/90">
                  <span className="font-semibold text-teal">
                    Central Jaffna Location:
                  </span>{" "}
                  Visit us at {CLINIC_INFO.addressShort} or call{" "}
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="font-semibold text-brown underline decoration-teal/50 underline-offset-4 hover:text-teal"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </div>
    </section>
  );
}
