import { Check } from "lucide-react";
import { motion } from "framer-motion";

import { Container } from "@/components/common/Container";
import { OptimizedImage } from "@/components/common/OptimizedImage";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { business } from "@/data/business";
import { sectionImages } from "@/data/images";

export function Owner() {
  const { owner } = business;

  const badges = [
    "Trusted Local Business",
    "Retail & Wholesale",
    "Wide Product Selection",
    "Friendly Customer Service",
    "Serving Puducherry Families",
    "Cosmetics, Jewellery, Toys, Gifts & Stationery",
  ];

  return (
    <Section id="owner" ariaLabelledBy="owner-heading" className="bg-surface border-b border-border/60">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          
          {/* Left Side: Owner Photograph */}
          <div className="lg:col-span-5">
            <ScrollReveal direction="left">
              <div className="relative group mx-auto max-w-sm lg:max-w-none overflow-hidden rounded-3xl border border-gold/25 shadow-lift bg-[#161616]/5 p-2">
                <div className="overflow-hidden rounded-2xl aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] w-full">
                  <OptimizedImage
                    image={sectionImages.aboutOwner}
                    sizes="(max-width: 768px) 100vw, 35vw"
                    className="size-full transition-transform duration-700 ease-out group-hover:scale-103"
                    imgClassName="object-cover size-full"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-60"
                  />
                </div>
                
                {/* Visual Label */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl border border-white/10 bg-black/60 backdrop-blur-md text-center">
                  <p className="font-heading text-lg font-semibold text-white">
                    {owner.name}
                  </p>
                  <p className="text-xs font-medium text-gold uppercase tracking-wider mt-0.5">
                    {owner.role}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Side: Title & Short Introduction */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <ScrollReveal delay={0.1}>
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-3.5 py-1 mb-4">
                <span className="size-1.5 rounded-full bg-gold animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold">
                  Proprietor
                </span>
              </div>
            </ScrollReveal>

            <SectionHeading
              title="Meet the Owner"
              subtitle="Serving Puducherry families with quality products and friendly service for years."
              align="left"
              className="mb-6"
            />

            <ScrollReveal delay={0.15}>
              <p className="text-base leading-relaxed text-text-muted sm:text-lg">
                At RR Fancy Shop, we believe in building long-term relationships with our customers. Mr. R. Munian personally manages the counter daily, assisting you in finding the perfect artificial jewellery, cosmetics, toys, or stationery tailored to your budget.
              </p>
              <p className="mt-4 text-base leading-relaxed text-text-muted">
                Whether you are walking in for a retail purchase or placing bulk wholesale orders for resellers or events across Puducherry, you are always welcomed with a friendly smile and expert service.
              </p>
            </ScrollReveal>

            {/* Feature Badges */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {badges.map((badge, i) => (
                <ScrollReveal key={badge} delay={0.2 + i * 0.06}>
                  <motion.div 
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex items-center gap-3 rounded-xl border border-border bg-background p-4 shadow-soft"
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold border border-gold/25">
                      <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-text">
                      {badge}
                    </span>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>

        </div>
      </Container>
    </Section>
  );
}
