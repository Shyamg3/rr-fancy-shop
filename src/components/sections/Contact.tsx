import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";

import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { OptimizedImage } from "@/components/common/OptimizedImage";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { Section } from "@/components/common/Section";
import { business } from "@/data/business";
import { sectionImages } from "@/data/images";
import { getDirectionsUrl, getPhoneHref, getWhatsAppUrl } from "@/lib/links";

export function Contact() {
  const { contact } = business;
  const { info } = contact;

  return (
    <Section id="contact" ariaLabelledBy="contact-heading" className="!p-0">
      <div className="relative min-h-[520px] overflow-hidden sm:min-h-[560px]">
        <OptimizedImage
          image={sectionImages.contact}
          sizes="100vw"
          className="absolute inset-0"
          imgClassName="object-[center_30%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/88 to-primary/75"
        />

        <Container className="relative z-10 py-16 sm:py-20 lg:py-24">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:max-w-xl lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                Contact Us
              </p>
              <h2
                id="contact-heading"
                className="mt-4 font-heading text-3xl font-semibold text-white sm:text-4xl lg:text-5xl"
              >
                {contact.title}
              </h2>
              <p className="mt-4 text-base text-white/75 sm:text-lg">
                {info.address}, {info.city}
              </p>

              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
                <a
                  href={getPhoneHref()}
                  className="inline-flex items-center gap-2 text-lg font-medium text-gold transition-colors hover:text-gold-light"
                >
                  <Phone className="size-5" aria-hidden="true" />
                  {info.phone}
                </a>
              </div>

              <p className="mt-4 text-sm text-white/60">{info.hours} · Daily</p>

              <div className="mt-10 flex w-full flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <Button
                  href={getWhatsAppUrl()}
                  variant="gold"
                  icon={
                    <MessageCircle
                      className="size-4"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  }
                >
                  WhatsApp
                </Button>
                <Button
                  href={getPhoneHref()}
                  variant="secondary"
                  icon={
                    <Phone
                      className="size-4"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  }
                >
                  Call Now
                </Button>
                <Button
                  href={getDirectionsUrl()}
                  variant="ghost"
                  icon={
                    <Navigation
                      className="size-4"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  }
                >
                  Google Maps
                </Button>
              </div>

              <p className="mt-8 inline-flex items-center gap-2 text-sm text-white/70">
                <MapPin className="size-4 text-gold" aria-hidden="true" />
                Lawspet Main Road, Puducherry
              </p>
            </div>
          </ScrollReveal>
        </Container>
      </div>
    </Section>
  );
}
