import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { Container } from "@/components/common/Container";
import { OptimizedImage } from "@/components/common/OptimizedImage";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { business } from "@/data/business";
import { galleryImages } from "@/data/images";

const categories = [
  { id: "all", label: "All" },
  { id: "storefront", label: "Store Front" },
  { id: "interior", label: "Store Interior" },
  { id: "owner", label: "Owner" },
  { id: "skincare", label: "Beauty & Skincare" },
  { id: "perfumes", label: "Perfumes" },
  { id: "makeup", label: "Makeup" },
  { id: "jewellery", label: "Jewellery" },
  { id: "toys", label: "Toys" },
  { id: "stationery", label: "Stationery" },
] as const;

export function Gallery() {
  const { gallery } = business;
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredImages = activeFilter === "all"
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeFilter);

  return (
    <Section id="gallery" ariaLabelledBy="gallery-heading" variant="alt">
      <Container>
        <SectionHeading title={gallery.title} subtitle={gallery.subtitle} />

        {/* Category Filters Bar */}
        <ScrollReveal delay={0.1}>
          <div className="mb-10 flex flex-wrap justify-start sm:justify-center gap-2 sm:gap-3 overflow-x-auto pb-4 max-w-full no-scrollbar select-none">
            {categories.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className="relative shrink-0 rounded-full px-5 py-2 text-xs font-semibold tracking-wide uppercase transition-all duration-300 focus:outline-none"
                  style={{ WebkitTapHighlightColor: "transparent" }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-pill"
                      className="absolute inset-0 bg-gold rounded-full shadow-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className={`relative z-10 transition-colors duration-300 ${isActive ? "text-primary" : "text-text-muted hover:text-text"}`}>
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Animated Masonry Gallery */}
        <ScrollReveal delay={0.2}>
          <div className="relative min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="columns-2 gap-4 sm:columns-3 sm:gap-5 lg:gap-6"
              >
                {filteredImages.map((image, index) => (
                  <motion.figure
                    key={image.src}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(index * 0.03, 0.3), // cap staggered load
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-border bg-surface shadow-soft sm:mb-5 transition-all duration-300 hover:border-gold/45 hover:shadow-lift group cursor-pointer"
                  >
                    <div className="overflow-hidden relative">
                      <OptimizedImage
                        image={image}
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="w-full"
                        imgClassName="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-350 group-hover:opacity-100 flex items-end p-4 sm:p-5">
                        <p className="text-white text-xs sm:text-sm font-medium leading-relaxed translate-y-2 transition-transform duration-350 group-hover:translate-y-0">
                          {image.alt}
                        </p>
                      </div>
                    </div>
                    <figcaption className="sr-only">{image.alt}</figcaption>
                  </motion.figure>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </Container>
    </Section>
  );
}
