import { Clock, MapPin, Navigation } from "lucide-react";

import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { business } from "@/data/business";
import { getDirectionsUrl } from "@/lib/links";

export function Location() {
  const { location, contact } = business;
  const { info } = contact;

  return (
    <Section id="location" ariaLabelledBy="location-heading" variant="alt">
      <Container>
        <SectionHeading title={location.title} subtitle={location.subtitle} />

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-10">
          <ScrollReveal className="lg:col-span-3">
            <div className="overflow-hidden rounded-2xl border border-border shadow-lift">
              <iframe
                title="RR Fancy Store on Google Maps"
                src={info.mapEmbedUrl}
                className="aspect-[4/3] w-full min-h-[280px] bg-border sm:min-h-[360px] lg:aspect-auto lg:h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15} className="flex flex-col justify-center lg:col-span-2">
            <address className="not-italic">
              <p className="flex gap-3 text-base text-text-muted">
                <MapPin className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
                <span>
                  <span className="block font-medium text-primary">{info.address}</span>
                  {info.city}
                </span>
              </p>
            </address>

            <p className="mt-6 flex gap-3 text-sm text-text-muted">
              <Clock className="size-5 shrink-0 text-gold" aria-hidden />
              <span>
                <span className="font-medium text-primary">Store Hours</span>
                <br />
                {info.hours} · Daily
              </span>
            </p>

            <p className="mt-6 text-sm leading-relaxed text-text-muted">
              Conveniently located on Lawspet Main Road in Bharathi Nagar — easy to find
              with parking nearby.
            </p>

            <div className="mt-8">
              <Button
                href={getDirectionsUrl()}
                variant="primary"
                icon={<Navigation className="size-4" aria-hidden />}
              >
                Open in Google Maps
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
}
