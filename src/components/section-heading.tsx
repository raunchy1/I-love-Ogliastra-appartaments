import { cn } from "@/lib/utils";

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "left",
  className,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {kicker && (
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-terracotta">
          {kicker}
        </p>
      )}
      <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl md:text-5xl text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-ink/70 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
