import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  variant?: "primary" | "secondary" | "gold" | "ghost";
  className?: string;
  external?: boolean;
};

const variants = {
  primary:
    "bg-primary text-white hover:bg-primary/90 shadow-soft hover:shadow-lift",
  secondary:
    "border border-border bg-surface text-primary hover:border-gold/40 hover:bg-background shadow-soft",
  gold: "bg-gold text-primary hover:bg-gold-light shadow-gold",
  ghost:
    "border border-white/20 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm",
};

export function Button({
  href,
  children,
  icon,
  variant = "primary",
  className,
  external = true,
}: ButtonProps) {
  const isExternal = external && !href.startsWith("#");

  return (
    <a
      href={href}
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={cn(
        "inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-medium transition-all duration-300 sm:w-auto",
        variants[variant],
        className,
      )}
    >
      {icon}
      {children}
    </a>
  );
}
