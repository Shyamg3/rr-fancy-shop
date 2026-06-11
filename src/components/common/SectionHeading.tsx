import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/common/ScrollReveal";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
};

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <ScrollReveal
      className={cn(
        "mb-12 sm:mb-16",
        align === "center" && "mx-auto max-w-2xl text-center",
        align === "left" && "max-w-xl text-left",
        className,
      )}
    >
      <h2
        className={cn(
          "font-heading text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl",
          dark ? "text-white" : "text-primary",
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            dark ? "text-white/70" : "text-text-muted",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </ScrollReveal>
  );
}
