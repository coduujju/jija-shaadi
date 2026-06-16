import React from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { COUPLE, VENUE_IMAGE, MAPS_URL } from "../../data/wedding";

const ease = [0.16, 1, 0.3, 1];

export const Venue = () => {
  return (
    <section
      data-testid="venue-section"
      className="relative w-full px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-sm border border-[#d4af37]/20">
          <img
            src={VENUE_IMAGE}
            alt="Bhanwar Singh Palace, Jaipur"
            loading="lazy"
            className="h-[460px] w-full object-cover md:h-[560px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1128] via-[#0a1128]/55 to-[#0a1128]/20" />

          <div className="absolute inset-0 flex flex-col items-center justify-end px-6 pb-14 text-center md:pb-20">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease }}
              className="font-body text-[10px] uppercase tracking-luxe text-[#d4af37] md:text-xs"
            >
              The Setting
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease, delay: 0.1 }}
              className="font-serif-display mt-4 text-4xl font-light text-[#fdfbf7] md:text-6xl"
            >
              {COUPLE.venue}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease, delay: 0.2 }}
              className="mt-4 flex items-center gap-2 font-cinzel text-sm uppercase tracking-[0.25em] text-[#fdfbf7]/75 md:text-base"
            >
              <MapPin size={16} className="text-[#eba0b4]" />
              {COUPLE.city}
            </motion.p>

            <motion.a
              data-testid="venue-directions-link"
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease, delay: 0.3 }}
              className="mt-9 inline-flex items-center gap-3 rounded-sm border border-[#d4af37]/50 bg-[#d4af37]/10 px-7 py-3 font-body text-xs uppercase tracking-[0.22em] text-[#fdfbf7] backdrop-blur-md transition-all duration-300 hover:bg-[#d4af37]/20 hover:shadow-[0_0_22px_rgba(235,160,180,0.3)]"
            >
              <Navigation size={15} className="text-[#d4af37]" />
              Get Directions
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
};
