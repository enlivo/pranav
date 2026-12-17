"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import copy from "@/content/homepage/copy.json";
import mediaMap from "@/content/homepage/media-map.json";
import Img from "@/components/ui/Img";

const CARD_SLOTS = ["latest-1", "latest-2", "latest-3"];
const OFFSETS = ["md:translate-y-0", "md:translate-y-16", "md:-translate-y-6"];

export default function Latest() {
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: cardsRef.current[0], start: "top 88%" },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="bg-deep-green py-section">
      <div className="mx-auto max-w-content px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <h2 className="font-heading font-semibold text-h2 text-cream">
            {copy.latestHeading.title}
          </h2>
          <a
            href="/stories"
            className="btn-fill inline-flex w-fit items-center gap-2 rounded bg-orange px-6 py-3 font-heading font-semibold text-cream"
            style={{ "--btn-fill-bg": "#F6CE40", "--btn-fill-fg": "#1D2E23" }}
          >
            {copy.latestHeading.cta}
            <span className="btn-arrow">→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {CARD_SLOTS.map((slot, i) => {
            const entry = mediaMap[slot];
            return (
              <a
                key={slot}
                href={`/stories/${entry.slug}`}
                ref={(el) => (cardsRef.current[i] = el)}
                className={`group card-hover block rounded bg-ink-green/40 overflow-hidden ${OFFSETS[i]} ${
                  i === 0 ? "md:col-span-2" : ""
                }`}
              >
                <div className={`card-img-zoom ${i === 0 ? "aspect-[21/9]" : "aspect-[4/3]"}`}>
                  <Img
                    slot={slot}
                    className="h-full w-full"
                    fill
                  />
                </div>
                <div className="p-7 md:p-8">
                  <div className="flex items-center gap-3 text-xs text-leaf font-heading font-semibold uppercase tracking-wide">
                    <span>{entry.tag}</span>
                    <span className="text-cream/40">•</span>
                    <span className="text-cream/50 normal-case font-medium">
                      {formatDate(entry.date)}
                    </span>
                  </div>
                  <h3 className="card-title-underline inline mt-4 font-heading text-2xl md:text-3xl font-medium text-cream leading-snug max-w-2xl">
                    {entry.title}
                  </h3>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
