import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Check, X, Loader2 } from "lucide-react";
import { API } from "../../lib/api";
import { LotusMark } from "./Motifs";

const ease = [0.16, 1, 0.3, 1];

export const Rsvp = () => {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState(null); // true | false | null
  const [status, setStatus] = useState("idle"); // idle | submitting | done
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) {
      setError("Please share your name.");
      return;
    }
    if (attending === null) {
      setError("Please let us know if you can make it.");
      return;
    }
    setStatus("submitting");
    try {
      await axios.post(`${API}/rsvp`, { name: name.trim(), attending });
      setStatus("done");
    } catch (err) {
      setStatus("idle");
      setError("Something went wrong. Please try again in a moment.");
    }
  };

  return (
    <section
      data-testid="rsvp-section"
      className="relative w-full px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-2xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
          className="font-body text-[10px] uppercase tracking-luxe text-[#d4af37] md:text-xs"
        >
          Will You Join Us
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
          className="font-serif-display mt-4 text-4xl font-light text-[#fdfbf7] md:text-5xl lg:text-6xl"
        >
          Kindly RSVP
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1, ease, delay: 0.2 }}
          className="mt-12 rounded-sm border border-[#d4af37]/20 bg-white/[0.03] p-8 backdrop-blur-xl md:p-12"
        >
          {status === "done" ? (
            <div
              data-testid="rsvp-success"
              className="flex flex-col items-center py-6"
            >
              <LotusMark size={36} className="text-[#eba0b4]" />
              <h3 className="font-serif-display mt-6 text-2xl font-light text-[#fdfbf7] md:text-3xl">
                {attending ? "We can't wait to celebrate with you!" : "We'll miss you dearly."}
              </h3>
              <p className="mt-4 font-body text-sm text-[#fdfbf7]/70 md:text-base">
                {attending
                  ? "Your response has been noted with joy. See you in Jaipur."
                  : "Thank you for letting us know — you'll be in our hearts."}
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="flex flex-col items-center">
              <p className="font-serif-display text-lg font-light italic text-[#fdfbf7]/70 md:text-xl">
                Your blessings would mean the world to us.
              </p>

              <div className="mt-9 w-full max-w-md text-left">
                <label
                  htmlFor="rsvp-name"
                  className="font-body text-[10px] uppercase tracking-[0.25em] text-[#d4af37]"
                >
                  Your Name
                </label>
                <input
                  id="rsvp-name"
                  data-testid="rsvp-name-input"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aarav Singh"
                  className="mt-3 w-full border-b border-[#d4af37]/30 bg-transparent pb-3 font-serif-display text-xl text-[#fdfbf7] placeholder:text-[#fdfbf7]/30 focus:border-[#d4af37] focus:outline-none"
                />
              </div>

              <div className="mt-10 flex w-full max-w-md flex-col gap-4 sm:flex-row">
                <button
                  type="button"
                  data-testid="rsvp-accept-btn"
                  onClick={() => setAttending(true)}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-sm border px-5 py-4 font-body text-xs uppercase tracking-[0.18em] transition-all duration-300 ${
                    attending === true
                      ? "border-[#d4af37] bg-[#d4af37]/15 text-[#fdfbf7] shadow-[0_0_18px_rgba(212,175,55,0.3)]"
                      : "border-[#d4af37]/25 text-[#fdfbf7]/70 hover:border-[#d4af37]/60"
                  }`}
                >
                  <Check size={15} className="text-[#d4af37]" />
                  Joyfully Accept
                </button>
                <button
                  type="button"
                  data-testid="rsvp-decline-btn"
                  onClick={() => setAttending(false)}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-sm border px-5 py-4 font-body text-xs uppercase tracking-[0.18em] transition-all duration-300 ${
                    attending === false
                      ? "border-[#eba0b4] bg-[#eba0b4]/10 text-[#fdfbf7]"
                      : "border-[#d4af37]/25 text-[#fdfbf7]/70 hover:border-[#eba0b4]/60"
                  }`}
                >
                  <X size={15} className="text-[#eba0b4]" />
                  Regretfully Decline
                </button>
              </div>

              {error && (
                <p
                  data-testid="rsvp-error"
                  className="mt-6 font-body text-sm text-[#eba0b4]"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                data-testid="rsvp-submit-btn"
                disabled={status === "submitting"}
                className="mt-10 inline-flex items-center gap-3 rounded-sm border border-[#d4af37]/50 bg-[#d4af37]/10 px-10 py-3.5 font-body text-xs uppercase tracking-[0.25em] text-[#fdfbf7] transition-all duration-300 hover:bg-[#d4af37]/20 hover:shadow-[0_0_22px_rgba(235,160,180,0.3)] disabled:opacity-60"
              >
                {status === "submitting" && (
                  <Loader2 size={15} className="animate-spin text-[#d4af37]" />
                )}
                Send Response
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
