import React, { useMemo } from "react";

// Lightweight CSS-only "gold dust" — slow rising shimmer particles.
export const GoldDust = ({ count = 28 }) => {
  const dust = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => {
        const size = Math.random() * 2.6 + 0.8;
        return {
          id: i,
          left: Math.random() * 100,
          size,
          duration: Math.random() * 16 + 14,
          delay: Math.random() * -30,
          maxOp: Math.random() * 0.5 + 0.25,
        };
      }),
    [count]
  );

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {dust.map((d) => (
        <span
          key={d.id}
          className="absolute bottom-[-10px] rounded-full"
          style={{
            left: `${d.left}%`,
            width: `${d.size}px`,
            height: `${d.size}px`,
            background:
              "radial-gradient(circle, #f7e9b0 0%, #d4af37 60%, rgba(212,175,55,0) 100%)",
            boxShadow: "0 0 6px rgba(212,175,55,0.6)",
            animation: `drift ${d.duration}s linear ${d.delay}s infinite`,
            "--max-op": d.maxOp,
          }}
        />
      ))}
    </div>
  );
};
