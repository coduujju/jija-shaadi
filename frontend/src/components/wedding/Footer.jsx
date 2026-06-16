import React from "react";
import { motion } from "framer-motion";
import { CrossedSwords, LotusMark } from "./Motifs";
import { COUPLE } from "../../data/wedding";

const ease = [0.16, 1, 0.3, 1];

export const Footer = () => {
  return (
    <footer
      data-testid="footer-section"
      className="relative w-full overflow-hidden px-6 pb-16 pt-24 text-center md:pt-32"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px max-w-3xl bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent" />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.16 } } }}
        className="mx-auto flex max-w-xl flex-col items-center"
      >
        <motion.div
          variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease } } }}
        >
          <CrossedSwords size={36} className="text-[#d4af37]" />
        </motion.div>

        <motion.h2
          variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease } } }}
          className="font-serif-display mt-7 text-3xl font-light text-[#fdfbf7] md:text-5xl"
        >
          <span className="gold-shimmer">{COUPLE.groom}</span>
          <span className="mx-3 text-[#eba0b4]/80">&amp;</span>
          <span className="gold-shimmer">{COUPLE.bride}</span>
        </motion.h2>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease } } }}
          className="mt-6 flex items-center gap-4"
        >
          <span className="h-px w-10 bg-[#d4af37]/30" />
          <LotusMark size={20} className="text-[#eba0b4]" />
          <span className="h-px w-10 bg-[#d4af37]/30" />
        </motion.div>

        <motion.p
          variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease } } }}
          className="font-serif-display mt-6 text-lg font-light italic text-[#fdfbf7]/70"
        >
          With love &amp; blessings, we await you in Jaipur.
        </motion.p>

        <motion.p
          variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease } } }}
          className="mt-9 font-body text-[10px] uppercase tracking-[0.3em] text-[#fdfbf7]/35"
        >
          10 — 11 July 2026 · {COUPLE.venue}
        </motion.p>
      </motion.div>
    </footer>
  );
};
