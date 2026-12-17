"use client";

import { useId } from "react";

/**
 * Marigold toran divider: a repeating garland-on-a-string pattern used
 * between sections. Purely decorative, drawn in-house (no external assets).
 */
export default function ToranDivider({ className = "", tone = "#F47E28" }) {
  const id = useId().replace(/:/g, "");

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-10 w-full select-none overflow-hidden md:h-12 ${className}`}
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`toran-${id}`} width="52" height="48" patternUnits="userSpaceOnUse">
            <path d="M0 2 Q26 34 52 2" fill="none" stroke="#C99A3B" strokeWidth="1.25" opacity="0.55" />
            <path d="M26 20 L26 27" stroke="#4BAE44" strokeWidth="2" strokeLinecap="round" />
            <circle cx="26" cy="33" r="5.5" fill={tone} />
            <circle cx="26" cy="33" r="5.5" fill="none" stroke="#F6CE40" strokeWidth="1.25" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#toran-${id})`} />
      </svg>
    </div>
  );
}
