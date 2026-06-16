import React from "react";
import { motion } from "framer-motion";
import { GALLERY } from "../../data/wedding";

const ease = [0.16, 1, 0.3, 1];

export const Gallery = () => {
  return (
    <section
      data-testid="gallery-section"
      className="relative w-full px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
            className="font-body text-[10px] uppercase tracking-luxe text-[#d4af37] md:text-xs"
          >
            Moments &amp; Memories
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
            className="font-serif-display mt-4 text-4xl font-light text-[#fdfbf7] md:text-5xl lg:text-6xl"
          >
            The Gallery
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: 0.2 }}
            className="mx-auto mt-5 max-w-md font-serif-display text-base font-light italic text-[#fdfbf7]/55"
          >
            A few cherished frames — soon to be joined by our own.
          </motion.p>
        </div>

        <div className="group/grid grid auto-rows-[200px] grid-cols-2 gap-4 md:auto-rows-[260px] lg:grid-cols-4">
          {GALLERY.map((item, i) => (
            <motion.figure
              key={i}
              data-testid={`gallery-item-${i}`}
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 1, ease, delay: (i % 4) * 0.1 }}
              className={`relative overflow-hidden rounded-sm border border-[#d4af37]/15 ${item.span}`}
            >
              <img
                src={item.url}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-all duration-700 ease-out will-change-transform group-hover/grid:opacity-50 hover:!opacity-100 hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1128]/50 via-transparent to-transparent" />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};
