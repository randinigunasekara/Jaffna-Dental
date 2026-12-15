"use client";

import Image from "next/image";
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

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-cream pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle Editorial Decorative Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-96 w-96 rounded-full bg-beige/90 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-teal/[0.06] blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Column: Editorial Messaging & Actions */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.25 : 0.65, ease: EASE }}
            className="lg:col-span-6 xl:col-span-6"
          >
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/20 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-teal shadow-2xs">
                <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{CLINIC_INFO.categoryBadge}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-beige px-3.5 py-1.5 text-xs font-semibold text-brown">
                <Users className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                <span>{CLINIC_INFO.followersBadge}</span>
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="mt-6 font-serif text-4xl font-semibold tracking-tight text-brown sm:text-5xl lg:text-[3.25rem] xl:text-[3.55rem] xl:leading-[1.09]">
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
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-yellow px-7 py-4 text-sm font-semibold text-brown shadow-[0_10px_25px_-12px_rgba(53,35,21,0.35)] transition-colors hover:bg-yellow-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:text-[0.95rem]"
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
                <span>Explore Treatments</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </motion.a>
            </div>

            {/* Three Compact Information Items */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-border-warm pt-7 sm:grid-cols-3">
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-2.5 rounded-xl p-1.5 -m-1.5 transition-colors hover:bg-beige/70"
              >
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                    Address
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-brown group-hover:text-teal">
                    {CLINIC_INFO.addressShort}
                  </p>
                </div>
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="group flex items-start gap-2.5 rounded-xl p-1.5 -m-1.5 transition-colors hover:bg-beige/70"
              >
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                    Direct Line
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-brown group-hover:text-teal">
                    {CLINIC_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={CLINIC_INFO.emailHref}
                className="group flex items-start gap-2.5 rounded-xl p-1.5 -m-1.5 transition-colors hover:bg-beige/70"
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

          {/* Right Column: Editorial Clinic Photograph + Floating Partnership Card */}
          <motion.div
            initial={{
              opacity: 0,
              y: prefersReducedMotion ? 0 : 18,
              scale: prefersReducedMotion ? 1 : 0.98,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0.3 : 0.75,
              delay: prefersReducedMotion ? 0 : 0.12,
              ease: EASE,
            }}
            className="relative lg:col-span-6 xl:col-span-6"
          >
            {/* Subtle decorative editorial frame behind image */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -bottom-3 hidden h-full w-full rounded-[2rem] border border-teal/20 bg-beige/70 sm:block"
            />

            <div className="relative overflow-hidden rounded-[2rem] border border-border-warm bg-beige shadow-[0_24px_60px_-24px_rgba(53,35,21,0.28)]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/hero-clinic.jpg"
                  alt="Warm sunlit modern dental treatment suite at Jaffna Dental Clinic"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brown/25 via-transparent to-transparent" />
              </div>

              {/* Floating Partnership Information Card */}
              <motion.div
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.25 : 0.6,
                  delay: prefersReducedMotion ? 0 : 0.32,
                  ease: EASE,
                }}
                className="relative m-4 rounded-2xl border border-border-warm/90 bg-white/95 p-4 shadow-[0_14px_34px_-14px_rgba(53,35,21,0.28)] backdrop-blur-md sm:absolute sm:right-auto sm:bottom-5 sm:left-5 sm:m-0 sm:max-w-xs"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal text-cream shadow-xs">
                    <Handshake className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-snug text-brown">
                      {CLINIC_INFO.partnerBadgeLabel}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-teal">
                      {CLINIC_INFO.partnerSupportLabel}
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
