"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ParallaxImage } from "@/components/ui/ParallaxImage";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ImageGallery() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative">
      {/* Subtle decorative warm-gold shape behind gallery */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-5 -left-5 hidden h-40 w-40 rounded-3xl border border-yellow/45 bg-yellow-soft/45 sm:block"
      />

      <div className="relative grid grid-cols-12 gap-4 sm:gap-5">
        {/* Primary Large Clinic Interior Photograph */}
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0.25 : 0.65, ease: EASE }}
          className="col-span-12 sm:col-span-7"
        >
          <ParallaxImage
            src="/images/clinic-interior.jpg"
            alt="Bright modern dental treatment room with dental chair and clinical setup"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 58vw, 34vw"
            offset={18}
            containerClassName="aspect-[4/5] w-full rounded-[1.75rem] border border-border-warm shadow-[0_20px_48px_-22px_rgba(53,35,21,0.22)]"
          />
        </motion.div>

        {/* Right Stacked Composition: Consultation + Equipment */}
        <div className="col-span-12 grid grid-cols-2 gap-4 sm:col-span-5 sm:flex sm:flex-col sm:justify-between sm:gap-5 sm:pt-8">
          {/* Supporting Dentist-Patient Consultation Photo */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: prefersReducedMotion ? 0.25 : 0.6,
              delay: prefersReducedMotion ? 0 : 0.12,
              ease: EASE,
            }}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] border border-border-warm bg-beige shadow-[0_16px_38px_-20px_rgba(53,35,21,0.22)] sm:aspect-[4/4.2]"
          >
            <Image
              src="/images/dentist-consultation.jfif"
              alt="Dentist consulting with a smiling patient while explaining dental treatment options"
              fill
              loading="lazy"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 42vw, 24vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </motion.div>

          {/* Smaller Dental Equipment / Treatment Preparation Photo */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: prefersReducedMotion ? 0.25 : 0.6,
              delay: prefersReducedMotion ? 0 : 0.2,
              ease: EASE,
            }}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] border border-border-warm bg-beige shadow-[0_16px_38px_-20px_rgba(53,35,21,0.2)]"
          >
            <Image
              src="/images/dental-equipment.jpg"
              alt="Clean modern dental chair unit and treatment preparation equipment"
              fill
              loading="lazy"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 42vw, 24vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </motion.div>
        </div>
      </div>

      {/* Subtle Editorial Caption Pill */}
      <div className="mt-4 flex items-center justify-between rounded-2xl border border-border-warm bg-cream/80 px-4 py-3 text-xs text-muted sm:px-5">
        <span className="font-semibold text-brown">
          181 KKS Road, Jaffna
        </span>
        <span className="font-medium text-teal">
          General &amp; Specialised Dental Care
        </span>
      </div>
    </div>
  );
}
