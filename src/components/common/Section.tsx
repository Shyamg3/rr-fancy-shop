import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  ariaLabelledBy?: string;
  ariaLabel?: string;
  children: ReactNode;
  className?: string;
  variant?: "default" | "alt" | "dark";
};

const variantStyles = {
  default: "bg-background",
  alt: "bg-surface",
  dark: "bg-primary text-white",
};

export function Section({
  id,
  ariaLabelledBy,
  ariaLabel,
  children,
  className,
  variant = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      aria-label={ariaLabel}
      className={cn(
        "py-16 sm:py-20 lg:py-28",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </section>
  );
}
