"use client";

import { useId } from "react";

/**
 * Bridge-arch section edge: a repeating shallow-arch silhouette used to
 * border a section, evoking the Pranava Sethu footbridge arches. Decorative
 * only — kept thin and placed at section edges so it never covers text.
 */
export default function BridgeEdge({ fill = "#FBF8F2", flip = false, className = "" }) {
  const id = useId().replace(/:/g, "");

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 h-7 overflow-hidden md:h-9 ${
        flip ? "top-0 rotate-180" : "bottom-0"
      } ${className}`}
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`bridge-${id}`} width="44" height="36" patternUnits="userSpaceOnUse">
            <path d="M0 36 Q22 6 44 36 Z" fill={fill} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#bridge-${id})`} />
      </svg>
    </div>
  );
}
