import React from "react";
import { motion } from "framer-motion";
import { LOGO_IMAGE } from "../../data/wedding";

// A minimal, fixed brand seal — the couple's gold monogram on an ivory medallion.
export const BrandMark = () => {
  return (
    <motion.a
      href="#top"
      data-testid="brand-mark"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
      className="group fixed left-5 top-5 z-50 md:left-8 md:top-8"
      aria-label="Trayambak & Ojaswini"
    >
      <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#fdfbf7] shadow-[0_4px_20px_rgba(0,0,0,0.35)] ring-1 ring-[#d4af37]/60 transition-all duration-500 group-hover:ring-[#d4af37] group-hover:shadow-[0_0_22px_rgba(212,175,55,0.4)] md:h-16 md:w-16">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `url(${LOGO_IMAGE})`,
            backgroundSize: "190%",
            backgroundPosition: "30% 40%",
            backgroundRepeat: "no-repeat",
          }}
          role="img"
          aria-label="Trayambak & Ojaswini monogram"
        />
      </div>
    </motion.a>
  );
};
