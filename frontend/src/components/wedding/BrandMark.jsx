import React from "react";
import { motion } from "framer-motion";
import { LOGO_GOLD } from "../../data/wedding";

// A minimal, fixed brand mark — the couple's full gold monogram lockup.
export const BrandMark = () => {
  return (
    <motion.a
      href="#top"
      data-testid="brand-mark"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
      className="group fixed left-5 top-5 z-50 md:left-8 md:top-7"
      aria-label="Ojaswini & Trayambak"
    >
      <img
        src={LOGO_GOLD}
        alt="Ojaswini & Trayambak monogram"
        className="h-11 w-auto opacity-85 drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)] transition-all duration-500 group-hover:opacity-100 group-hover:drop-shadow-[0_0_14px_rgba(212,175,55,0.45)] md:h-14"
      />
    </motion.a>
  );
};
