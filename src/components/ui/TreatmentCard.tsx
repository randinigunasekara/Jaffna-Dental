"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { DentalServiceCard } from "@/data/services";

interface TreatmentCardProps {
  service: DentalServiceCard;
}

export function TreatmentCard({ service }: TreatmentCardProps) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border-warm bg-white shadow-[0_10px_28px_-18px_rgba(53,35,21,0.14)] transition-shadow duration-300 hover:border-teal/35 hover:shadow-[0_20px_42px_-18px_rgba(53,35,21,0.22)]"
    >
      {/* Image Container with Hover Zoom */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-beige">
        <Image
          src={service.imageSrc}
          alt={service.imageAlt}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brown/20 via-transparent to-transparent" />
        <span className="absolute top-3.5 left-3.5 rounded-full border border-white/50 bg-white/92 px-3 py-1 text-[11px] font-semibold tracking-wide text-teal shadow-2xs backdrop-blur-sm">
          {service.category}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-serif text-xl font-semibold leading-snug text-brown transition-colors duration-200 group-hover:text-teal">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            {service.description}
          </p>
        </div>

        <div className="mt-5 border-t border-border-warm/80 pt-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal transition-colors hover:text-brown focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
          >
            <span>Enquire Now</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
