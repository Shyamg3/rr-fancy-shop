import { ScrollReveal } from "@/components/common/ScrollReveal";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { business } from "@/data/business";

export function WhyChooseUs() {
  const { whyChooseUs } = business;

  return (
    <Section id="why-choose-us" ariaLabelledBy="why-heading" variant="dark">
      <Container>
        <SectionHeading
          title={whyChooseUs.title}
          subtitle={whyChooseUs.subtitle}
          dark
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {whyChooseUs.items.map((item, index) => (
            <li
              key={item.id}
              className="list-none rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-colors duration-300 hover:border-gold/40 hover:bg-white/10 sm:p-8"
            >
              <ScrollReveal delay={index * 0.08} className="size-full">
                <div>
                  <span className="font-heading text-3xl font-medium text-gold/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
