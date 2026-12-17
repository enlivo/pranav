"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import copy from "@/content/homepage/copy.json";
import Img from "@/components/ui/Img";

export default function FeatureCard() {
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: cardRef.current, start: "top 85%" },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  const { eyebrow, title, body, cta } = copy.feature;

  return (
    <section className="bg-cream py-section">
      <div
        ref={cardRef}
        className="mx-auto max-w-content px-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch rounded bg-sand overflow-hidden">
          <div className="flex flex-col justify-center gap-5 p-10 md:p-14">
            <span className="font-heading text-sm font-semibold uppercase tracking-wide text-leaf">
              {eyebrow}
            </span>
            <h3 className="font-heading font-semibold text-h2 text-ink-green">
              {title}
            </h3>
            <p className="font-heading text-ink-green/75 text-lg leading-relaxed">
              {body}
            </p>
            <a
              href="/our-work/smart-shala"
              className="btn-fill mt-2 inline-flex w-fit items-center gap-2 rounded bg-ink-green px-6 py-3 font-heading font-semibold text-cream"
              style={{ "--btn-fill-bg": "#00521A", "--btn-fill-fg": "#FBF8F2" }}
            >
              {cta}
              <span className="btn-arrow">→</span>
            </a>
          </div>
          <div className="relative min-h-[320px] md:min-h-[420px] flex items-center justify-center p-4 md:p-8">
            <div className="organic-mask-1 relative h-full w-full overflow-hidden">
              <Img slot="feature-card" className="h-full w-full" fill />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
