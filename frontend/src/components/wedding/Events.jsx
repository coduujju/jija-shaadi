import React from "react";
import { motion } from "framer-motion";
import { Clock, CalendarDays } from "lucide-react";
import { EVENTS, COUPLE } from "../../data/wedding";
import { LotusMark } from "./Motifs";

const ease = [0.16, 1, 0.3, 1];

const EventCard = ({ event, index }) => (
  <motion.article
    data-testid={`event-card-${event.id}`}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 1, ease, delay: index * 0.15 }}
    className="group relative flex flex-col items-center overflow-hidden rounded-sm border border-[#d4af37]/20 bg-white/[0.03] px-8 py-12 text-center backdrop-blur-xl transition-colors duration-500 hover:border-[#d4af37]/50"
  >
    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

    <span className="font-body text-[10px] uppercase tracking-luxe text-[#d4af37]">
      {event.subtitle}
    </span>

    <h3 className="font-serif-display mt-4 text-4xl font-light text-[#fdfbf7] md:text-5xl">
      {event.name}
    </h3>

    <div className="my-6 flex items-center gap-3 text-[#eba0b4]">
      <span className="h-px w-8 bg-[#d4af37]/30" />
      <LotusMark size={18} className="text-[#eba0b4]/80" />
      <span className="h-px w-8 bg-[#d4af37]/30" />
    </div>

    <div className="flex flex-col items-center gap-3 font-body text-sm text-[#fdfbf7]/80">
      <span className="flex items-center gap-2 uppercase tracking-[0.18em]">
        <CalendarDays size={15} className="text-[#d4af37]" />
        {event.day} · {event.date}
      </span>
      <span className="flex items-center gap-2 uppercase tracking-[0.18em]">
        <Clock size={15} className="text-[#d4af37]" />
        {event.time}
      </span>
    </div>

    <p className="font-serif-display mt-6 max-w-[15rem] text-base font-light italic text-[#fdfbf7]/60">
      {event.note}
    </p>
  </motion.article>
);

export const Events = () => {
  return (
    <section
      data-testid="events-section"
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
            Three Days of Celebration
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
            className="font-serif-display mt-4 text-4xl font-light text-[#fdfbf7] md:text-5xl lg:text-6xl"
          >
            The Festivities
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: 0.2 }}
            className="mt-5 font-cinzel text-xs uppercase tracking-[0.25em] text-[#fdfbf7]/55 md:text-sm"
          >
            All ceremonies at {COUPLE.venue}, {COUPLE.city}
          </motion.p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 md:gap-7">
          {EVENTS.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};
