import { motion } from "framer-motion";

import { business } from "@/data/business";

const ease = [0.22, 1, 0.36, 1] as const;

type HeroLogoProps = {
  variant?: "default" | "light";
};

export function HeroLogo({ variant = "default" }: HeroLogoProps) {
  const { name, location } = business.business;
  const light = variant === "light";

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.65, ease }}
      className="flex items-center gap-4"
      aria-label={`${name} logo`}
    >
      <div
        className={`relative flex size-16 shrink-0 items-center justify-center rounded-2xl border shadow-gold sm:size-[4.5rem] ${
          light
            ? "border-gold/50 bg-white/10 backdrop-blur-sm"
            : "border-gold/40 bg-primary"
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-1 rounded-[0.65rem] bg-gradient-to-br from-gold/25 via-transparent to-accent/20"
        />
        <span className="relative font-heading text-2xl font-bold tracking-tight text-gold sm:text-3xl">
          RR
        </span>
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-gold/80"
        />
      </div>

      <div className="min-w-0 text-left">
        <p
          className={`font-heading text-lg font-semibold leading-tight sm:text-xl ${
            light ? "text-white" : "text-primary"
          }`}
        >
          {name}
        </p>
        <p className="mt-0.5 text-xs font-medium tracking-wide text-gold sm:text-sm">
          {location}
        </p>
      </div>
    </motion.div>
  );
}
