import React from "react";
import { motion } from "framer-motion";
import { ESSENCE_IMAGE, STORY_QUOTE, COUPLE } from "../../data/wedding";
import { LotusMark } from "./Motifs";

const ease = [0.16, 1, 0.3, 1];

export const Essence = () => {
  return (
    <section
      data-testid="essence-section"
      className="relative w-full overflow-hidden px-6 py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2 md:gap-20">
        {/* Art */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.3, ease }}
          className="relative"
        >
          <div className="absolute -inset-3 rounded-sm border border-[#d4af37]/25" />
          <div className="relative overflow-hidden rounded-sm">
            <img
              data-testid="essence-image"
              src={ESSENCE_IMAGE}
              alt="Two hands exchanging a lotus, in the spirit of Radha and Krishna"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1128]/40 via-transparent to-transparent" />
          </div>
        </motion.div>

        {/* Words */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
          }}
          className="flex flex-col items-start"
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease } } }}
          >
            <LotusMark size={30} className="text-[#eba0b4]" />
          </motion.div>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease } } }}
            className="mt-6 font-body text-[10px] uppercase tracking-luxe text-[#d4af37] md:text-xs"
          >
            Our Essence
          </motion.p>

          <motion.h2
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease } } }}
            className="font-serif-display mt-5 text-3xl font-light leading-snug text-[#fdfbf7] md:text-4xl lg:text-5xl"
          >
            A love painted in blue &amp; gold
          </motion.h2>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease } } }}
            className="font-serif-display mt-7 max-w-md text-lg font-light italic leading-relaxed text-[#fdfbf7]/75 md:text-xl"
          >
            “{STORY_QUOTE.text}”
          </motion.p>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease } } }}
            className="mt-7 font-cinzel text-sm uppercase tracking-[0.25em] text-[#d4af37]/90"
          >
            {COUPLE.groomRank} {COUPLE.groom} &nbsp;·&nbsp; {COUPLE.brideRank} {COUPLE.bride}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};
