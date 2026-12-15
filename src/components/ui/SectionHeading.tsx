import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-border-warm/90 bg-white/80 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-teal uppercase shadow-[0_2px_10px_-4px_rgba(43,29,18,0.08)] backdrop-blur-xs",
          align === "center" && "justify-center"
        )}
      >
        <span
          className="h-2 w-2 rounded-full bg-yellow ring-2 ring-yellow/35"
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-serif text-3xl leading-[1.14] font-semibold tracking-tight text-brown sm:text-4xl lg:text-[2.65rem]">
        {title}
      </h2>

      {description && (
        <p className="text-base leading-relaxed text-muted sm:text-[1.0625rem]">
          {description}
        </p>
      )}
    </div>
  );
}
