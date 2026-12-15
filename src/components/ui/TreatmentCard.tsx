"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Handshake, HeartHandshake, Sparkles } from "lucide-react";
import type { CompactService, FeaturedTreatment } from "@/data/treatments";
import type { TreatmentOption } from "@/data/clinic";

interface FeaturedTreatmentCardProps {
  treatment: FeaturedTreatment;
  onSelectTreatment: (option: TreatmentOption) => void;
}

export function FeaturedTreatmentCard({
  treatment,
  onSelectTreatment,
}: FeaturedTreatmentCardProps) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border-warm bg-cream shadow-[0_10px_30px_-16px_rgba(53,35,21,0.14)] transition-shadow duration-300 hover:shadow-[0_20px_44px_-18px_rgba(53,35,21,0.22)]"
    >
      {/* Image Frame with Hover Zoom */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-beige">
        <Image
          src={treatment.imageSrc}
          alt={treatment.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brown/35 via-transparent to-transparent" />

        {/* Partnership Badge */}
        <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/92 px-3 py-1 text-xs font-medium text-brown shadow-xs backdrop-blur-sm">
            <Handshake className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
            {treatment.partnerBadge}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-brown/85 px-2.5 py-1 text-[11px] font-medium text-cream backdrop-blur-sm">
            <Calendar className="h-3 w-3 text-yellow" aria-hidden="true" />
            {treatment.updatedDate}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <span className="inline-block rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold tracking-wide text-teal">
            {treatment.categoryTag}
          </span>

          <h3 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-brown sm:text-[1.65rem] sm:leading-snug">
            {treatment.title}
          </h3>

          <p className="mt-3 text-[0.975rem] leading-relaxed text-muted">
            {treatment.description}
          </p>
        </div>

        <div className="mt-7 pt-5 border-t border-border-warm/80">
          <button
            type="button"
            onClick={() => onSelectTreatment(treatment.formOption)}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-yellow px-6 py-3.5 text-sm font-semibold text-brown shadow-xs transition-all duration-200 hover:bg-yellow-hover hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:w-auto"
          >
            <span>{treatment.ctaLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

interface CompactServiceCardProps {
  service: CompactService;
  onSelectTreatment: (option: TreatmentOption) => void;
}

export function CompactServiceCard({
  service,
  onSelectTreatment,
}: CompactServiceCardProps) {
  const Icon = service.icon === "sparkles" ? Sparkles : HeartHandshake;

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col justify-between rounded-2xl border border-border-warm bg-beige/70 p-6 transition-all duration-300 hover:border-teal/30 hover:bg-cream hover:shadow-[0_12px_28px_-16px_rgba(53,35,21,0.16)] sm:p-7"
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal/12 text-teal transition-colors duration-200 group-hover:bg-teal group-hover:text-cream">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="rounded-full border border-border-warm bg-white/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-teal">
            {service.category}
          </span>
        </div>

        <h3 className="mt-5 font-serif text-xl font-semibold text-brown">
          {service.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
          {service.description}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-border-warm/70">
        <button
          type="button"
          onClick={() => onSelectTreatment(service.formOption)}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-teal transition-colors hover:text-brown focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
        >
          <span>Enquire about this care</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </motion.article>
  );
}
