import React from "react";
import { motion } from "framer-motion";
import { GoldDust } from "./GoldDust";
import { CrossedSwords, LotusMark } from "./Motifs";
import { COUPLE } from "../../data/wedding";

const ease = [0.16, 1, 0.3, 1];

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, ease, delay: 0.2 + i * 0.18 },
  }),
};

export const Hero = () => {
  return (
    <section
      data-testid="hero-section"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* Ambient radial glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full bg-[#1a2a5e] opacity-40 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-[40vh] w-[40vh] rounded-full bg-[#d4af37] opacity-[0.06] blur-[120px]" />
      </div>

      <GoldDust count={30} />

      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          custom={0}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mb-8 flex flex-col items-center gap-3 text-[#d4af37]"
        >
          <CrossedSwords size={40} className="text-[#d4af37]" />
          <span className="font-body text-[10px] uppercase tracking-luxe text-[#d4af37]/80 md:text-xs">
            Together, We Stand
          </span>
        </motion.div>

        <motion.p
          custom={1}
          variants={fade}
          initial="hidden"
          animate="show"
          className="font-body text-xs uppercase tracking-[0.4em] text-[#fdfbf7]/55 md:text-sm"
        >
          The Wedding Of
        </motion.p>

        <motion.h1
          custom={2}
          variants={fade}
          initial="hidden"
          animate="show"
          className="font-serif-display mt-6 text-5xl font-light leading-[0.95] tracking-tight text-[#fdfbf7] sm:text-6xl md:text-7xl lg:text-[5.5rem]"
        >
          <span className="gold-shimmer">{COUPLE.groom}</span>
          <span className="mx-3 inline-block align-middle text-3xl font-light text-[#eba0b4]/80 md:text-5xl">
            &amp;
          </span>
          <span className="gold-shimmer">{COUPLE.bride}</span>
        </motion.h1>

        <motion.div
          custom={3}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-8 flex items-center gap-5"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#d4af37]/60 md:w-20" />
          <LotusMark size={22} className="text-[#eba0b4]" />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#d4af37]/60 md:w-20" />
        </motion.div>

        <motion.p
          custom={4}
          variants={fade}
          initial="hidden"
          animate="show"
          className="font-serif-display mt-7 max-w-md text-xl font-light italic text-[#fdfbf7]/75 md:text-2xl"
        >
          {COUPLE.tagline}
        </motion.p>

        <motion.div
          custom={5}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-9 font-body text-sm uppercase tracking-[0.3em] text-[#d4af37] md:text-base"
        >
          10 — 11 July 2026
        </motion.div>
        <motion.div
          custom={6}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-2 font-cinzel text-xs uppercase tracking-[0.25em] text-[#fdfbf7]/55 md:text-sm"
        >
          {COUPLE.venue} · {COUPLE.city}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-[#fdfbf7]/40"
        >
          <span className="font-body text-[10px] uppercase tracking-[0.3em]">
            Scroll
          </span>
          <span className="h-8 w-px bg-gradient-to-b from-[#d4af37]/60 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
};
