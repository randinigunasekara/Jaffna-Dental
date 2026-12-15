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
    "group flex items-start gap-4 rounded-3xl border border-border-warm bg-white/85 p-5 shadow-[0_8px_24px_-16px_rgba(53,35,21,0.12)] transition-all duration-200 hover:border-teal/35 hover:bg-white hover:shadow-[0_14px_30px_-16px_rgba(53,35,21,0.18)]",
    className
  );

  const innerContent = (
    <>
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal transition-colors duration-200 group-hover:bg-teal group-hover:text-white">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold tracking-wider text-muted uppercase">
          {label}
        </p>
        <p className="mt-1 whitespace-nowrap text-base font-semibold text-brown transition-colors group-hover:text-teal">
          {value}
        </p>
        {secondaryValue && (
          <p className="mt-0.5 text-sm text-muted">{secondaryValue}</p>
        )}
        {actionLabel && (
          <span className="mt-2 inline-flex items-center text-xs font-semibold text-teal underline decoration-teal/40 underline-offset-4 group-hover:decoration-teal">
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
