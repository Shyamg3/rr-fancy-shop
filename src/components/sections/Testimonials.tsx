import { Star } from "lucide-react";

import { Container } from "@/components/common/Container";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { business } from "@/data/business";

export function Testimonials() {
  const { testimonials } = business;

  return (
    <Section id="testimonials" ariaLabelledBy="testimonials-heading">
      <Container>
        <SectionHeading
          title={testimonials.title}
          subtitle={testimonials.subtitle}
        />

        <ul className="grid gap-6 md:grid-cols-3 md:gap-8">
          {testimonials.items.map((item, index) => (
            <li
              key={item.id}
              className="list-none flex flex-col rounded-2xl border border-border bg-surface p-7 shadow-soft transition-shadow duration-300 hover:shadow-lift sm:p-8"
            >
              <ScrollReveal delay={index * 0.1} className="flex h-full flex-col size-full">
                <div className="flex h-full flex-col">
                  <div className="flex gap-1 text-gold" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="size-4 fill-gold" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-5 flex-1 font-heading text-lg leading-relaxed text-primary">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <footer className="mt-6 border-t border-border pt-5">
                    <cite className="not-italic">
                      <p className="text-sm font-semibold text-primary">{item.name}</p>
                      <p className="text-xs text-text-muted">{item.location}</p>
                    </cite>
                  </footer>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
