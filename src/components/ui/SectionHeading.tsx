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
        "space-y-3.5",
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-teal uppercase",
          align === "center" && "justify-center"
        )}
      >
        <span className="h-px w-6 bg-teal/60" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-serif text-3xl font-semibold tracking-tight text-brown sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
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
