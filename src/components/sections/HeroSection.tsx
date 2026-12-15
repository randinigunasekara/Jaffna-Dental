"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Handshake,
  Mail,
  MapPin,
  Phone,
  Stethoscope,
  Users,
} from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { ParallaxImage } from "@/components/ui/ParallaxImage";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-110px)] items-center overflow-hidden bg-cream pt-8 pb-16 sm:pt-12 sm:pb-24 lg:py-16"
    >
      {/* Subtle Decorative Editorial Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-[26rem] w-[26rem] rounded-full bg-beige/90 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-teal/[0.06] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1920px] px-4 sm:px-6 lg:px-[0.5in]">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Column: Editorial Heading, Description & Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.25 : 0.7,
              ease: EASE,
            }}
            className="lg:col-span-6"
          >
            {/* Brand & Community Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/25 bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-teal uppercase shadow-2xs">
                <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{CLINIC_INFO.heroBrandBadge}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-beige px-3.5 py-1.5 text-xs font-semibold text-brown">
                <Users className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                <span>{CLINIC_INFO.heroFollowersBadge}</span>
              </span>
            </div>

            {/* Large Editorial Heading */}
            <h1 className="mt-6 font-serif text-4xl font-semibold tracking-tight text-brown sm:text-5xl lg:text-[3.35rem] xl:text-[3.7rem] xl:leading-[1.08]">
              {CLINIC_INFO.heroHeading}
            </h1>

            {/* Supporting Description */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {CLINIC_INFO.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <motion.a
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                href={CLINIC_INFO.phoneHref}
                className="inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-yellow px-7 py-4 text-sm font-semibold text-brown shadow-[0_12px_28px_-14px_rgba(53,35,21,0.38)] transition-colors hover:bg-yellow-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:text-[0.95rem]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call {CLINIC_INFO.phoneDisplay}</span>
              </motion.a>

              <motion.a
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-brown/20 bg-white px-7 py-4 text-sm font-semibold text-brown transition-colors hover:border-teal hover:text-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:text-[0.95rem]"
              >
                <span>Explore Our Treatments</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </motion.a>
            </div>

            {/* Compact Clinic Information Row */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-border-warm pt-7 sm:grid-cols-3">
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group -m-1.5 flex items-start gap-2.5 rounded-xl p-1.5 transition-colors hover:bg-beige/75"
              >
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                    Location
                  </p>
                  <p className="mt-0.5 whitespace-nowrap text-sm font-semibold text-brown group-hover:text-teal">
                    {CLINIC_INFO.addressShort}
                  </p>
                </div>
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="group -m-1.5 flex items-start gap-2.5 rounded-xl p-1.5 transition-colors hover:bg-beige/75"
              >
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                    Direct Line
                  </p>
                  <p className="mt-0.5 whitespace-nowrap text-sm font-semibold text-brown group-hover:text-teal">
                    {CLINIC_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={CLINIC_INFO.emailHref}
                className="group -m-1.5 flex items-start gap-2.5 rounded-xl p-1.5 transition-colors hover:bg-beige/75"
              >
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                    Email
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-brown group-hover:text-teal">
                    {CLINIC_INFO.email}
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Large Editorial Clinic Photograph & Partnership Card */}
          <motion.div
            initial={{
              opacity: 0,
              y: prefersReducedMotion ? 0 : 20,
              scale: prefersReducedMotion ? 1 : 0.98,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0.3 : 0.78,
              delay: prefersReducedMotion ? 0 : 0.1,
              ease: EASE,
            }}
            className="relative lg:col-span-6"
          >
            {/* Subtle decorative architectural frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -bottom-4 hidden h-[92%] w-[92%] rounded-[2.25rem] border border-teal/20 bg-beige/75 sm:block"
            />

            {/* Primary Large Hero Photograph with Parallax */}
            <div className="relative">
              <ParallaxImage
                src="/images/hero.png"
                alt="Sunlit modern dental treatment suite with calm warm architectural interior"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                offset={18}
                disableZoom
                containerClassName="aspect-[3/2] w-full rounded-[2rem] border border-border-warm shadow-[0_28px_64px_-24px_rgba(53,35,21,0.3)]"
              />

              {/* Top-Left Location & Specialty Labels */}
              <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 sm:top-5 sm:left-5 sm:right-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-white/92 px-3.5 py-1.5 text-xs font-semibold text-brown shadow-xs backdrop-blur-md">
                  <MapPin className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  <span>{CLINIC_INFO.addressShort}</span>
                </span>

                <span className="inline-flex items-center rounded-full bg-brown/85 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-cream backdrop-blur-md">
                  Preventive · Aligners · Implants
                </span>
              </div>

              {/* Floating Partnership Information Card */}
              <motion.div
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.25 : 0.65,
                  delay: prefersReducedMotion ? 0 : 0.36,
                  ease: EASE,
                }}
                className="relative mt-4 rounded-2xl border border-border-warm bg-white/95 p-4 shadow-[0_16px_38px_-14px_rgba(53,35,21,0.28)] backdrop-blur-md sm:absolute sm:right-5 sm:bottom-5 sm:left-5 sm:mt-0 sm:max-w-sm"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal text-cream shadow-xs">
                    <Handshake className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-wider text-teal uppercase">
                      Clinical Partnership
                    </p>
                    <p className="mt-0.5 text-sm font-semibold leading-snug text-brown">
                      {CLINIC_INFO.partnerName}
                    </p>
                    <p className="text-xs text-muted">
                      Led by {CLINIC_INFO.doctorName}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
