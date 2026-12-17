"use client";

import { useState } from "react";
import copy from "@/content/homepage/copy.json";
import mediaMap from "@/content/homepage/media-map.json";
import { MotifByName } from "@/components/ui/Motifs";
import Reveal from "@/components/ui/Reveal";

const PHOTO_SLOT = {
  health: "whatwedo-health",
  education: "whatwedo-education",
  environment: "whatwedo-environment",
  culture: "whatwedo-culture",
};

const ROW_COLOR = {
  orange: { bg: "#F47E28", fg: "#FBF8F2" },
  yellow: { bg: "#F6CE40", fg: "#1D2E23" },
  leaf: { bg: "#4BAE44", fg: "#FBF8F2" },
  "deep-green": { bg: "#00521A", fg: "#FBF8F2" },
};

export default function WhatWeDo() {
  const items = copy.whatWeDo;
  const [active, setActive] = useState(0);

  return (
    <section
      id="what-we-do"
      className="relative overflow-hidden py-section bg-ink-green"
    >
      {items.map((item, i) => {
        const media = mediaMap[PHOTO_SLOT[item.key]];
        return (
          <div
            key={item.key}
            aria-hidden={i !== active}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          >
            {media?.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={media.src}
                alt={media.alt}
                className="h-full w-full object-cover"
                style={{ objectPosition: media.focal }}
              />
            ) : (
              <div className="h-full w-full bg-deep-green" />
            )}
          </div>
        );
      })}
      {/* Darkens only where the heading and row text sit, not the whole photo */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-green/85 via-ink-green/55 to-ink-green/20" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -bottom-20 opacity-10"
      >
        <MotifByName
          name={items[active].motif}
          className="h-[420px] w-[420px] transition-all duration-700 text-cream"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-content px-6">
        <Reveal as="h2" className="font-heading font-semibold text-h2 mb-10 text-cream">
          What we do
        </Reveal>

        <div className="border-t border-cream/20">
          {items.map((item, i) => {
            const isActive = i === active;
            const rowColor = ROW_COLOR[item.color] || ROW_COLOR.leaf;
            return (
              <button
                key={item.key}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group relative flex w-full items-center justify-between overflow-hidden border-b border-cream/20 px-4 py-6 text-left md:px-6"
                style={{ color: isActive ? rowColor.fg : undefined }}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 origin-left transition-transform duration-500 ease-out ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                  style={{ background: rowColor.bg }}
                />

                <span className="relative flex items-center gap-4 text-cream" style={{ color: isActive ? rowColor.fg : undefined }}>
                  <MotifByName
                    name={item.motif}
                    className="h-7 w-7 shrink-0"
                  />
                  <span
                    className={`inline-block origin-left font-heading text-2xl md:text-3xl font-medium transition-transform duration-500 ease-out ${
                      isActive ? "scale-110" : "scale-100"
                    } ${isActive ? "" : "text-cream/60"}`}
                    style={{ color: isActive ? rowColor.fg : undefined }}
                  >
                    {item.label}
                  </span>
                </span>

                <span
                  className="relative hidden md:block max-w-md text-sm leading-relaxed pr-8 transition-opacity duration-500"
                  style={{ opacity: isActive ? 1 : 0, color: isActive ? rowColor.fg : undefined }}
                >
                  {item.body}
                </span>

                <span
                  className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-500 ${
                    isActive ? "bg-white border-white" : "border-current text-cream"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5"
                    fill="none"
                    style={{ color: isActive ? rowColor.bg : "currentColor" }}
                  >
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            );
          })}
        </div>

        <p className="md:hidden mt-6 max-w-md text-sm leading-relaxed text-cream">
          {items[active].body}
        </p>
      </div>
    </section>
  );
}
