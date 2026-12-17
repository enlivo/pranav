"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotifByName } from "./Motifs";

const DEFAULT_SET = ["drop", "book", "sapling", "diya", "drop", "sapling"];

/**
 * Large, layered leaf/motif shapes bleeding off a section edge. Each layer
 * drifts at its own speed as the page scrolls, for depth (farmafrica-style
 * parallax foliage) — plus a slow idle bob so it's never fully still.
 */
export default function MotifCluster({
  corner = "top-right",
  tone = "#4BAE44",
  size = 110,
  count = 5,
  className = "",
}) {
  const wrapRef = useRef(null);
  const itemRefs = useRef([]);
  const positions = CORNER_LAYOUTS[corner] || CORNER_LAYOUTS["top-right"];
  const icons = positions.slice(0, count);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const section = wrapRef.current?.closest("section") || wrapRef.current;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const depth = 30 + i * 28; // each layer travels a different distance
        const dir = i % 2 === 0 ? -1 : 1;
        gsap.to(el, {
          y: dir * depth,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`pointer-events-none absolute overflow-hidden ${CORNER_WRAP[corner]} ${className}`}
    >
      {icons.map((pos, i) => {
        const name = DEFAULT_SET[i % DEFAULT_SET.length];
        return (
          <div
            key={i}
            ref={(el) => (itemRefs.current[i] = el)}
            className="motif-drift absolute"
            style={{
              top: pos.top,
              left: pos.left,
              right: pos.right,
              bottom: pos.bottom,
              width: size * pos.scale,
              height: size * pos.scale,
              animationDelay: `${i * 0.6}s`,
            }}
          >
            <MotifByName
              name={name}
              className="h-full w-full"
              style={{ color: pos.tone || tone, opacity: pos.opacity ?? 0.5 }}
            />
          </div>
        );
      })}
    </div>
  );
}

const CORNER_WRAP = {
  "top-right": "-top-10 -right-10 w-[60vw] max-w-[640px] h-[60vw] max-h-[640px]",
  "top-left": "-top-10 -left-10 w-[60vw] max-w-[640px] h-[60vw] max-h-[640px]",
  "bottom-right": "-bottom-10 -right-10 w-[60vw] max-w-[640px] h-[60vw] max-h-[640px]",
  "bottom-left": "-bottom-10 -left-10 w-[60vw] max-w-[640px] h-[60vw] max-h-[640px]",
};

const CORNER_LAYOUTS = {
  "top-right": [
    { top: "4%", right: "10%", scale: 1.6, opacity: 0.4 },
    { top: "22%", right: "-6%", scale: 1.1, opacity: 0.55 },
    { top: "-4%", right: "38%", scale: 0.85, opacity: 0.35 },
    { top: "40%", right: "22%", scale: 1.3, opacity: 0.45 },
    { top: "10%", right: "60%", scale: 0.7, opacity: 0.3 },
  ],
  "top-left": [
    { top: "4%", left: "10%", scale: 1.6, opacity: 0.4 },
    { top: "22%", left: "-6%", scale: 1.1, opacity: 0.55 },
    { top: "-4%", left: "38%", scale: 0.85, opacity: 0.35 },
    { top: "40%", left: "22%", scale: 1.3, opacity: 0.45 },
    { top: "10%", left: "60%", scale: 0.7, opacity: 0.3 },
  ],
  "bottom-right": [
    { bottom: "4%", right: "10%", scale: 1.6, opacity: 0.4 },
    { bottom: "22%", right: "-6%", scale: 1.1, opacity: 0.55 },
    { bottom: "-4%", right: "38%", scale: 0.85, opacity: 0.35 },
    { bottom: "40%", right: "22%", scale: 1.3, opacity: 0.45 },
    { bottom: "10%", right: "60%", scale: 0.7, opacity: 0.3 },
  ],
  "bottom-left": [
    { bottom: "4%", left: "10%", scale: 1.6, opacity: 0.4 },
    { bottom: "22%", left: "-6%", scale: 1.1, opacity: 0.55 },
    { bottom: "-4%", left: "38%", scale: 0.85, opacity: 0.35 },
    { bottom: "40%", left: "22%", scale: 1.3, opacity: 0.45 },
    { bottom: "10%", left: "60%", scale: 0.7, opacity: 0.3 },
  ],
};
