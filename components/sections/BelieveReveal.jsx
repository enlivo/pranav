"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import copy from "@/content/homepage/copy.json";
import MotifCluster from "@/components/ui/MotifCluster";

export default function BelieveReveal() {
  const missionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        missionRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: missionRef.current,
            start: "top 80%",
          },
        }
      );
    }, missionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#CDEBF7] via-[#EAF5EC] to-cream py-section-lg min-h-[90vh] flex items-center">
      <MotifCluster corner="top-right" tone="#4BAE44" />
      <MotifCluster corner="bottom-left" tone="#F6CE40" size={90} count={4} />
      <div
        ref={missionRef}
        className="relative z-10 mx-auto max-w-content px-6 grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-10 md:gap-16 items-center"
      >
        <h2 className="font-heading font-semibold text-[clamp(2.6rem,6vw,5rem)] leading-[0.98] text-ink-green">
          {copy.believe.headline}
        </h2>
        <div>
          <p className="text-xl md:text-2xl text-ink-green/90 font-heading leading-relaxed">
            {copy.believe.mission}
          </p>
          <p className="mt-5 text-sm text-ink-green/60 font-heading">
            {copy.believe.founded}
          </p>
          <a
            href="#what-we-do"
            className="btn-fill mt-8 inline-flex items-center gap-2 rounded bg-deep-green px-7 py-3.5 font-heading font-semibold text-cream"
            style={{ "--btn-fill-bg": "#4BAE44", "--btn-fill-fg": "#1D2E23" }}
          >
            See what we do
            <span className="btn-arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
