import { motion, useReducedMotion } from "framer-motion";
import { Clock, MapPin, MessageCircle } from "lucide-react";

import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { OptimizedImage } from "@/components/common/OptimizedImage";
import { HeroLogo } from "@/components/sections/hero/HeroLogo";
import { business } from "@/data/business";
import { sectionImages } from "@/data/images";
import { getDirectionsUrl, getWhatsAppUrl } from "@/lib/links";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { hero, contact } = business;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[92svh] flex items-center overflow-hidden bg-[#0A0A0A] text-white"
    >
      {/* Premium dark luxury background with soft gold ambient glows */}
      <div className="absolute inset-0 bg-[#0A0A0A] overflow-hidden" aria-hidden="true">
        {/* Subtle radial gold gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.06),transparent_70%)]" />
        
        {/* Soft gold ambient glow top-left */}
        <div className="absolute -top-48 -left-48 size-[600px] rounded-full bg-gold/5 blur-[130px] pointer-events-none" />
        {/* Soft gold ambient glow bottom-right */}
        <div className="absolute -bottom-48 -right-48 size-[600px] rounded-full bg-gold/5 blur-[130px] pointer-events-none" />
      </div>

      <Container className="relative z-10 w-full py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          
          {/* LEFT SIDE: Brand Title, Headline, Supporting Description, CTAs */}
          <div className="max-w-xl lg:max-w-none lg:col-span-7">
            <HeroLogo variant="light" />

            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease }}
              className="mt-8"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 backdrop-blur-sm">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-gold shadow-[0_0_8px_rgba(212,175,55,0.9)]"
                />
                <span className="text-xs font-semibold tracking-wide text-gold sm:text-sm">
                  {hero.badge}
                </span>
              </span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease }}
              className="mt-6 font-heading text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:mt-8 sm:text-5xl md:text-6xl lg:text-6.5xl"
            >
              {hero.headline}
            </motion.h1>

            <motion.div
              aria-hidden="true"
              initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.32, ease }}
              className="mt-6 h-px w-20 origin-left bg-gradient-to-r from-gold to-transparent sm:mt-8"
            />

            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease }}
              className="mt-6 text-base leading-relaxed text-white/80 sm:text-lg sm:leading-8"
            >
              {hero.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.38, ease }}
              className="mt-10 flex w-full flex-col gap-3 sm:flex-row sm:gap-4"
            >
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
                WhatsApp Us
              </Button>
              <Button
                href={getDirectionsUrl()}
                variant="ghost"
                icon={
                  <MapPin className="size-4" strokeWidth={1.75} aria-hidden="true" />
                }
              >
                Google Maps Directions
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-md sm:mt-10"
              role="status"
              aria-label={`Store hours: ${contact.info.hours}`}
            >
              <span className="flex size-10 items-center justify-center rounded-xl bg-gold/20 text-gold">
                <Clock className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                  Open Daily
                </p>
                <p className="text-sm font-medium text-white">
                  {contact.info.hours}
                </p>
                <p className="text-xs text-white/60">{hero.locationLine}</p>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE (Mobile: below text): Large Featured Storefront Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96, y: shouldReduceMotion ? 0 : 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease }}
            className="w-full lg:col-span-5"
          >
            <div className="group relative overflow-hidden rounded-3xl border border-gold/20 bg-white/5 p-3.5 shadow-gold backdrop-blur-sm transition-all duration-500 hover:border-gold/40 hover:bg-white/10">
              {/* Entire shop storefront is visible inside this card */}
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] w-full">
                <OptimizedImage
                  image={sectionImages.hero}
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  className="size-full transition-transform duration-700 ease-out group-hover:scale-105"
                  imgClassName="object-cover size-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-85" />
              </div>
              <div className="p-4 sm:p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-heading text-lg font-semibold text-white">Our Physical Storefront</p>
                    <p className="text-xs text-white/60">Lawspet Main Road, Puducherry</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-gold/15 px-3.5 py-1 text-[10px] font-semibold tracking-wider text-gold uppercase border border-gold/30">
                    Visit Us
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
