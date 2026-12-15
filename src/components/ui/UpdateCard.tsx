"use client";

import { motion } from "framer-motion";
import { Calendar, Handshake } from "lucide-react";
import type { ClinicUpdate } from "@/data/updates";

interface UpdateCardProps {
  update: ClinicUpdate;
}

export function UpdateCard({ update }: UpdateCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group flex h-full flex-col justify-between rounded-2xl border border-border-warm bg-cream/70 p-6 shadow-[0_8px_24px_-16px_rgba(53,35,21,0.12)] transition-all duration-300 hover:border-teal/35 hover:bg-cream hover:shadow-[0_18px_36px_-18px_rgba(53,35,21,0.2)] sm:p-7"
    >
      <div>
        {/* Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold text-teal">
            {update.category}
          </span>
          <time className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
            <Calendar className="h-3.5 w-3.5 text-teal/80" aria-hidden="true" />
            {update.date}
          </time>
        </div>

        {/* Title */}
        <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-brown transition-colors duration-200 group-hover:text-teal sm:text-[1.35rem]">
          {update.title}
        </h3>

        {/* Description */}
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
          {update.description}
        </p>
      </div>

      {/* Subtle Editorial Footer */}
      <div className="mt-6 flex items-center justify-between border-t border-border-warm/80 pt-4 text-xs text-muted">
        <span className="font-medium text-brown/80">
          {update.filterGroup}
        </span>
        {update.isPartnerPost ? (
          <span className="inline-flex items-center gap-1 font-medium text-teal">
            <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
            Implant Centre Partner
          </span>
        ) : (
          <span className="font-medium text-muted">Patient Education</span>
        )}
      </div>
    </motion.article>
  );
}
