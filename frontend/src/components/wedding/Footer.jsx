import React from "react";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { CrossedSwords, LotusMark } from "./Motifs";
import { COUPLE, RITUAL_IMAGE, INSTAGRAM_URL } from "../../data/wedding";

const ease = [0.16, 1, 0.3, 1];

export const Footer = () => {
  return (
    <footer
      data-testid="footer-section"
      className="relative w-full overflow-hidden px-6 pb-16 pt-0 text-center"
    >
      {/* Ritual photo banner, fading into the night-blue */}
      <motion.div
        initial={{ opacity: 0, scale: 1.06 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.6, ease }}
        className="relative mx-auto h-[44vh] max-h-[460px] w-full overflow-hidden md:h-[56vh]"
        data-testid="ritual-photo"
      >
        <img
          src={RITUAL_IMAGE}
          alt="Marigold blessings cupped in open palms"
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
        {/* fades: top into navy, bottom into navy, subtle blue tint */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a1128] via-transparent to-[#0a1128]" />
        <div className="pointer-events-none absolute inset-0 bg-[#0a1128]/25" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0a1128] to-transparent" />
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 top-[2px] mx-auto h-px max-w-3xl bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent" />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.16 } } }}
        className="relative z-10 mx-auto -mt-20 flex max-w-xl flex-col items-center md:-mt-24"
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

        <motion.a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="instagram-link"
          variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease } } }}
          className="group mt-8 inline-flex items-center gap-2.5 rounded-full border border-[#d4af37]/30 px-5 py-2.5 font-body text-[10px] uppercase tracking-[0.25em] text-[#fdfbf7]/70 transition-all duration-300 hover:border-[#d4af37]/70 hover:text-[#fdfbf7] hover:shadow-[0_0_18px_rgba(235,160,180,0.25)]"
        >
          <Instagram size={15} className="text-[#d4af37]" />
          @jabmilatoo
        </motion.a>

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
