import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/common/Container";
import { OptimizedImage } from "@/components/common/OptimizedImage";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { business } from "@/data/business";
import { sectionImages } from "@/data/images";

export function Categories() {
  const { categories } = business;

  return (
    <Section id="categories" ariaLabelledBy="categories-heading">
      <Container>
        <SectionHeading
          title={categories.title}
          subtitle={categories.subtitle}
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {categories.items.map((category, index) => {
            const image = sectionImages.categories[category.imageKey];
            return (
              <li
                key={category.id}
                className="list-none"
              >
                <ScrollReveal delay={index * 0.06}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-soft transition-shadow duration-300 hover:border-gold/35 hover:shadow-lift"
                  >
                    <article>
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <OptimizedImage
                          image={image}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="size-full transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/25 to-transparent"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                          <h3 className="font-heading text-xl font-semibold text-white sm:text-2xl">
                            {category.name}
                          </h3>
                        </div>
                        <ArrowUpRight
                          className="absolute right-4 top-4 size-5 text-gold opacity-0 transition-all group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="p-5 text-sm leading-relaxed text-text-muted sm:p-6">
                        {category.description}
                      </p>
                    </article>
                  </motion.div>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
