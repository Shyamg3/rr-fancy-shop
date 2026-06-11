import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-gold/30 bg-surface/90 px-4 py-1.5 text-xs font-medium tracking-wide text-text-muted shadow-soft backdrop-blur-sm sm:text-sm",
        className,
      )}
    >
      {children}
    </span>
  );
}
