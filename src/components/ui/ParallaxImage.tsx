"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface ParallaxImageProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  offset?: number;
  disableZoom?: boolean;
  containerClassName?: string;
  imageClassName?: string;
}

export function ParallaxImage({
  src,
  alt,
  sizes,
  priority = false,
  offset = 24,
  disableZoom = false,
  containerClassName,
  imageClassName,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-offset, offset]
  );

  return (
    <div
      ref={ref}
      className={cn("relative overflow-hidden bg-beige", containerClassName)}
    >
      <motion.div
        style={{ y }}
        className={cn(
          "relative h-full w-full",
          !disableZoom &&
            !prefersReducedMotion &&
            "scale-[1.09] will-change-transform"
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          loading={priority ? undefined : "lazy"}
          sizes={sizes}
          className={cn("object-cover", imageClassName)}
        />
      </motion.div>
    </div>
  );
}
