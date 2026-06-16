import React from "react";

// Minimal crossed sabres — a subtle nod to the couple's military service.
export const CrossedSwords = ({ className = "", size = 44 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Blade 1 */}
    <path
      d="M18 20 L70 72"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path d="M70 72 L80 82 L74 84 L66 76 Z" fill="currentColor" />
    {/* Guard 1 */}
    <path d="M60 78 L72 66" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    {/* Blade 2 */}
    <path
      d="M82 20 L30 72"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path d="M30 72 L20 82 L26 84 L34 76 Z" fill="currentColor" />
    {/* Guard 2 */}
    <path d="M40 78 L28 66" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const LotusMark = ({ className = "", size = 28 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M50 78 C50 78 30 70 26 50 C24 60 34 72 50 78 Z"
      fill="currentColor"
      opacity="0.55"
    />
    <path
      d="M50 78 C50 78 70 70 74 50 C76 60 66 72 50 78 Z"
      fill="currentColor"
      opacity="0.55"
    />
    <path
      d="M50 80 C50 80 36 62 40 40 C44 50 50 58 50 80 Z"
      fill="currentColor"
      opacity="0.8"
    />
    <path
      d="M50 80 C50 80 64 62 60 40 C56 50 50 58 50 80 Z"
      fill="currentColor"
      opacity="0.8"
    />
    <path
      d="M50 80 C48 60 50 38 50 26 C50 38 52 60 50 80 Z"
      fill="currentColor"
    />
  </svg>
);
