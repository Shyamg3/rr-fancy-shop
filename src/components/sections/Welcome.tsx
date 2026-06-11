import { motion } from "framer-motion";

import { Container } from "@/components/common/Container";
import { OptimizedImage } from "@/components/common/OptimizedImage";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { business } from "@/data/business";
import { sectionImages } from "@/data/images";

export function Welcome() {
  const { welcome } = business;

  return (
    <Section id="welcome" ariaLabelledBy="welcome-heading" variant="alt">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal direction="left">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="relative overflow-hidden rounded-3xl border border-gold/25 shadow-lift"
            >
              <OptimizedImage
                image={sectionImages.welcome}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[4/3] sm:aspect-[5/4]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent"
              />
            </motion.div>
          </ScrollReveal>

          <div>
            <SectionHeading
              title={welcome.title}
              subtitle={welcome.subtitle}
              align="left"
              className="mb-8"
            />
            <div className="space-y-5">
              {welcome.paragraphs.map((paragraph, i) => (
                <ScrollReveal key={i} delay={i * 0.08}>
                  <p className="text-base leading-relaxed text-text-muted sm:text-lg">
                    {paragraph}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
