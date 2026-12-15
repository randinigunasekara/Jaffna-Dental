"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { CLINIC_INFO, CONTACT_SECTION_COPY } from "@/data/clinic";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactCard } from "@/components/ui/ContactCard";
import { MotionWrapper } from "@/components/ui/MotionWrapper";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-cream py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1920px] px-4 sm:px-6 lg:px-[0.5in]">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-14">
          {/* Left Side: Clinic Contact Information */}
          <MotionWrapper className="lg:col-span-5">
            <SectionHeading
              eyebrow={CONTACT_SECTION_COPY.eyebrow}
              title={CONTACT_SECTION_COPY.heading}
              description={CONTACT_SECTION_COPY.description}
            />

            <div className="mt-8 space-y-4">
              <ContactCard
                icon={<MapPin className="h-5 w-5" aria-hidden="true" />}
                label="ADDRESS"
                value={CLINIC_INFO.addressShort}
                secondaryValue={CLINIC_INFO.addressRegion}
                href={CLINIC_INFO.googleMapsUrl}
                external
                actionLabel="View directions on Google Maps"
              />

              <ContactCard
                icon={<Phone className="h-5 w-5" aria-hidden="true" />}
                label="PHONE"
                value={CLINIC_INFO.phoneDisplay}
                href={CLINIC_INFO.phoneHref}
                actionLabel="Call clinic directly"
              />

              <ContactCard
                icon={<Mail className="h-5 w-5" aria-hidden="true" />}
                label="EMAIL"
                value={CLINIC_INFO.email}
                href={CLINIC_INFO.emailHref}
                actionLabel="Send an email enquiry"
              />
            </div>
          </MotionWrapper>

          {/* Right Side: Visual Location Showcase & Google Maps Link */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{
              duration: prefersReducedMotion ? 0.25 : 0.65,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: EASE,
            }}
            className="lg:col-span-7"
          >
            <div className="group relative overflow-hidden rounded-[2rem] border border-border-warm bg-white shadow-[0_24px_56px_-24px_rgba(53,35,21,0.26)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-beige sm:aspect-[16/11]">
                <Image
                  src="/images/clinic-exterior.jpg"
                  alt="Welcoming modern dental clinic reception desk with warm neutral tones"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brown/60 via-brown/15 to-transparent" />

                {/* Top Location Pill */}
                <div className="absolute top-4 left-4 sm:top-5 sm:left-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/92 px-3.5 py-1.5 text-xs font-semibold text-brown shadow-xs backdrop-blur-md">
                    <MapPin
                      className="h-3.5 w-3.5 text-teal"
                      aria-hidden="true"
                    />
                    <span>Kankesanthurai (KKS) Road, Jaffna</span>
                  </span>
                </div>
              </div>

              {/* Location Information Overlay & Google Maps CTA */}
              <div className="relative flex flex-col justify-between gap-5 bg-white p-6 sm:flex-row sm:items-center sm:p-7">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-teal uppercase">
                    {CLINIC_INFO.name}
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold text-brown">
                    {CLINIC_INFO.addressShort}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">
                    {CLINIC_INFO.addressRegion} · {CLINIC_INFO.subtitle}
                  </p>
                </div>

                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-yellow px-6 py-3.5 text-sm font-semibold text-brown shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-yellow-hover hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:w-auto"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{CONTACT_SECTION_COPY.mapsButtonLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
