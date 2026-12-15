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
        "group flex h-full flex-col rounded-3xl border border-border-warm transition-all duration-300 hover:border-teal/35 hover:shadow-[0_18px_36px_-18px_rgba(53,35,21,0.18)]",
        variant === "cream"
          ? "bg-cream/85 hover:bg-cream shadow-[0_8px_24px_-16px_rgba(53,35,21,0.12)]"
          : "bg-white shadow-[0_10px_28px_-18px_rgba(53,35,21,0.14)]",
        compact ? "p-5" : "p-6 sm:p-7",
        className
      )}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal/12 text-teal transition-colors duration-200 group-hover:bg-teal group-hover:text-white">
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
