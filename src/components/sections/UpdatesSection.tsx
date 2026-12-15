"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CLINIC_UPDATES,
  UPDATE_FILTERS,
  UPDATES_SECTION_COPY,
  type UpdateFilterCategory,
} from "@/data/updates";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { UpdateCard } from "@/components/ui/UpdateCard";
import { cn } from "@/lib/utils";

export function UpdatesSection() {
  const [activeFilter, setActiveFilter] =
    useState<UpdateFilterCategory>("All Updates");

  const filteredUpdates =
    activeFilter === "All Updates"
      ? CLINIC_UPDATES
      : CLINIC_UPDATES.filter((item) => item.filterGroup === activeFilter);

  return (
    <section
      id="updates"
      className="scroll-mt-24 border-y border-border-warm/70 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <MotionWrapper>
            <SectionHeading
              eyebrow={UPDATES_SECTION_COPY.eyebrow}
              title={UPDATES_SECTION_COPY.heading}
            />
          </MotionWrapper>

          {/* Animated Category Filter Controls */}
          <MotionWrapper delay={0.08}>
            <div
              role="tablist"
              aria-label="Filter clinic updates by category"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-border-warm bg-cream p-1.5"
            >
              {UPDATE_FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={cn(
                      "relative cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:text-sm",
                      isActive
                        ? "text-white"
                        : "text-brown/80 hover:text-teal"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="updates-active-filter"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-xl bg-teal shadow-xs"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          </MotionWrapper>
        </div>

        {/* Responsive Two-Column Editorial Article Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredUpdates.map((update) => (
              <UpdateCard key={update.id} update={update} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
