import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContactCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  secondaryValue?: string;
  href?: string;
  external?: boolean;
  actionLabel?: string;
  className?: string;
}

export function ContactCard({
  icon,
  label,
  value,
  secondaryValue,
  href,
  external = false,
  actionLabel,
  className,
}: ContactCardProps) {
  const cardClasses = cn(
    "group flex items-start gap-4 rounded-2xl border border-border-warm/90 bg-white/90 p-5 shadow-[0_10px_28px_-18px_rgba(43,29,18,0.11)] backdrop-blur-xs transition-all duration-250 hover:-translate-y-0.5 hover:border-yellow/80 hover:bg-white hover:shadow-[0_18px_36px_-18px_rgba(43,29,18,0.16)]",
    className
  );

  const innerContent = (
    <>
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-yellow/40 bg-yellow-soft/75 text-brown transition-all duration-200 group-hover:border-teal group-hover:bg-teal group-hover:text-white">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
          {label}
        </p>
        <p className="mt-1 break-words text-base font-semibold text-brown transition-colors group-hover:text-teal">
          {value}
        </p>
        {secondaryValue && (
          <p className="mt-0.5 text-sm text-muted">{secondaryValue}</p>
        )}
        {actionLabel && (
          <span className="mt-2 inline-flex items-center text-xs font-semibold text-teal underline decoration-yellow underline-offset-4 transition-colors group-hover:text-brown">
            {actionLabel}
          </span>
        )}
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={cn(
          cardClasses,
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
        )}
      >
        {innerContent}
      </a>
    );
  }

  return <div className={cardClasses}>{innerContent}</div>;
}
