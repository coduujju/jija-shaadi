import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { COUPLE } from "../../data/wedding";

const ease = [0.16, 1, 0.3, 1];

function getRemaining(target) {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, done: diff === 0 };
}

const Unit = ({ value, label, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.9, ease, delay: index * 0.12 }}
    className="flex flex-col items-center px-4 sm:px-8"
    data-testid={`countdown-${label.toLowerCase()}`}
  >
    <span className="font-serif-display text-5xl font-light tabular-nums text-[#fdfbf7] sm:text-6xl md:text-7xl">
      {String(value).padStart(2, "0")}
    </span>
    <span className="mt-2 font-body text-[10px] uppercase tracking-[0.3em] text-[#d4af37] md:text-xs">
      {label}
    </span>
  </motion.div>
);

export const Countdown = () => {
  const [time, setTime] = useState(() => getRemaining(COUPLE.weddingDate));

  useEffect(() => {
    const t = setInterval(() => setTime(getRemaining(COUPLE.weddingDate)), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      data-testid="countdown-section"
      className="relative w-full px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
          className="font-body text-[10px] uppercase tracking-luxe text-[#d4af37] md:text-xs"
        >
          Counting Every Heartbeat
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
          className="font-serif-display mt-4 text-3xl font-light text-[#fdfbf7] md:text-4xl"
        >
          {time.done ? "Today, forever begins" : "Until they say yes"}
        </motion.h2>

        <div className="mt-14 flex items-stretch justify-center divide-x divide-[#d4af37]/20">
          <Unit value={time.days} label="Days" index={0} />
          <Unit value={time.hours} label="Hours" index={1} />
          <Unit value={time.minutes} label="Minutes" index={2} />
          <Unit value={time.seconds} label="Seconds" index={3} />
        </div>
      </div>
    </section>
  );
};
