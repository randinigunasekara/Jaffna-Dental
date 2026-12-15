import Image from "next/image";
import { cn } from "@/lib/utils";
import { CLINIC_INFO } from "@/data/clinic";

interface ClinicLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function ClinicLogo({ variant = "light", className }: ClinicLogoProps) {
  const isDarkSurface = variant === "dark";

  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <div
        className={cn(
          "relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border bg-white p-1 transition-transform duration-300 sm:h-[52px] sm:w-[52px]",
          isDarkSurface
            ? "border-cream/20 shadow-sm"
            : "border-border-warm/90 shadow-xs"
        )}
      >
        <Image
          src="/images/Jaffna Dental Clinic Mascot Logo.png"
          alt="Jaffna Dental Clinic – Dr. Purushothaman Mascot Logo"
          width={52}
          height={52}
          priority={!isDarkSurface}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="flex flex-col leading-tight">
        <span
          className={cn(
            "font-serif text-lg font-semibold tracking-tight sm:text-[1.2rem]",
            isDarkSurface ? "text-cream" : "text-brown"
          )}
        >
          {CLINIC_INFO.name}
        </span>
        <span
          className={cn(
            "text-[11px] font-medium tracking-wide sm:text-xs",
            isDarkSurface ? "text-cream/70" : "text-muted"
          )}
        >
          {CLINIC_INFO.subtitle}
        </span>
      </div>
    </div>
  );
}
