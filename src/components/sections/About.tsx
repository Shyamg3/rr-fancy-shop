import { Check } from "lucide-react";

import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { OptimizedImage } from "@/components/common/OptimizedImage";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { business } from "@/data/business";
import { sectionImages } from "@/data/images";
import { getWhatsAppUrl } from "@/lib/links";

export function About() {
  const { about, owner, businessModel } = business;

  return (
    <Section id="about" ariaLabelledBy="about-heading">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal direction="left">
            <div className="relative overflow-hidden rounded-3xl border border-gold/25 shadow-lift">
              <OptimizedImage
                image={sectionImages.aboutOwner}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="aspect-[4/5] sm:aspect-[3/4]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="font-heading text-xl font-semibold text-white sm:text-2xl">
                  {owner.name}
                </p>
                <p className="mt-1 text-sm font-medium text-gold">
                  {owner.role}
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div>
            <SectionHeading
              title={about.title}
              subtitle={about.subtitle}
              align="left"
              className="mb-8"
            />

            <ScrollReveal delay={0.1}>
              <p className="text-base leading-relaxed text-text-muted sm:text-lg">
                {owner.bio}
              </p>
            </ScrollReveal>

            {about.paragraphs.map((paragraph, i) => (
              <ScrollReveal key={i} delay={0.15 + i * 0.08}>
                <p className="mt-5 text-base leading-relaxed text-text-muted">
                  {paragraph}
                </p>
              </ScrollReveal>
            ))}

            <ul className="mt-8 space-y-4">
              {owner.highlights.map((item, i) => (
                <li key={item} className="list-none">
                  <ScrollReveal delay={0.2 + i * 0.08}>
                    <div className="flex gap-3 text-sm text-text-muted sm:text-base">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                        <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      {item}
                    </div>
                  </ScrollReveal>
                </li>
              ))}
            </ul>

            <ScrollReveal delay={0.45} className="mt-10">
              <Button href={getWhatsAppUrl()} variant="secondary" className="!w-auto">
                Speak with Us
              </Button>
            </ScrollReveal>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3 sm:gap-6">
          {about.stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="rounded-2xl border border-border bg-surface p-6 text-center shadow-soft sm:p-8">
                <p className="font-heading text-3xl font-semibold text-gold sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-text-muted">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-12">
          <div className="grid gap-6 rounded-2xl border border-gold/25 bg-surface p-6 shadow-soft sm:grid-cols-2 sm:p-8 lg:gap-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                Retail
              </p>
              <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
                {businessModel.retail}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                Wholesale
              </p>
              <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
                {businessModel.wholesale}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </Section>
  );
}
