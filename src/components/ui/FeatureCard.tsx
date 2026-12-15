"use client";

import { motion } from "framer-motion";
import {
  Handshake,
  HeartHandshake,
  MapPin,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { HighlightItem } from "@/data/clinic";
import { cn } from "@/lib/utils";

const ICON_MAP = {
  heart: HeartHandshake,
  sparkles: Sparkles,
  handshake: Handshake,
  message: MessageSquareText,
  shield: ShieldCheck,
  mapPin: MapPin,
} as const;

interface FeatureCardProps {
  item: HighlightItem;
  variant?: "cream" | "white";
  compact?: boolean;
  className?: string;
}

export function FeatureCard({
  item,
  variant = "cream",
  compact = false,
  className,
}: FeatureCardProps) {
  const Icon = ICON_MAP[item.icon];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border-warm/90 transition-all duration-300 hover:border-yellow/80 hover:shadow-[0_20px_44px_-22px_rgba(43,29,18,0.16)]",
        variant === "cream"
          ? "bg-gradient-to-b from-cream/90 to-beige/55 hover:from-white hover:to-cream/90 shadow-[0_8px_24px_-18px_rgba(43,29,18,0.1)]"
          : "bg-white/95 shadow-[0_12px_30px_-20px_rgba(43,29,18,0.12)]",
        compact ? "p-5" : "p-6 sm:p-7",
        className
      )}
    >
      {/* Subtle golden top highlight line on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-yellow/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-yellow/40 bg-yellow-soft/75 text-brown shadow-2xs transition-all duration-200 group-hover:border-teal group-hover:bg-teal group-hover:text-white">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>

      <h3
        className={cn(
          "font-serif font-semibold text-brown",
          compact ? "mt-4 text-lg" : "mt-5 text-xl"
        )}
      >
        {item.title}
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-muted">
        {item.description}
      </p>
    </motion.div>
  );
}
