import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

import { business } from "@/data/business";
import { getWhatsAppUrl } from "@/lib/links";

export function WhatsAppCTA() {
  return (
    <motion.a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${business.business.name} on WhatsApp`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-6 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift sm:bottom-8 sm:right-8 sm:size-16"
    >
      <MessageCircle className="size-7 sm:size-8" strokeWidth={1.75} aria-hidden />
    </motion.a>
  );
}
