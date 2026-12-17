"use client";

import { useState } from "react";
import testimonials from "@/content/testimonials.json";
import MotifCluster from "@/components/ui/MotifCluster";
import Reveal from "@/components/ui/Reveal";

export default function TestimonialsSlider() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const go = (delta) => setI((n) => (n + delta + testimonials.length) % testimonials.length);

  return (
    <section className="relative overflow-hidden bg-cream py-section">
      <MotifCluster corner="top-right" tone="#4BAE44" />
      <div className="relative z-10 mx-auto max-w-content px-6">
        <div className="flex items-end justify-between gap-6 mb-12">
          <Reveal as="h2" className="font-heading font-semibold text-h2 text-ink-green">
            Voices who've seen the work
          </Reveal>
          <a
            href="/testimonials"
            className="btn-fill hidden sm:inline-flex w-fit shrink-0 items-center gap-2 rounded bg-ink-green px-5 py-2.5 font-heading text-sm font-semibold text-cream"
            style={{ "--btn-fill-bg": "#00521A", "--btn-fill-fg": "#FBF8F2" }}
          >
            All testimonials
            <span className="btn-arrow">→</span>
          </a>
        </div>

        <div className="organic-text-2" style={{ "--organic-bg": "#F2EBD9" }}>
          <div className="grid md:grid-cols-[13rem_1fr] gap-8 md:gap-12 items-center">
            <div className="relative mx-auto md:mx-0 h-44 w-44 md:h-52 md:w-52 shrink-0">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-full w-full rounded-[2rem] border-4 border-orange"
              />
              <div className="relative h-full w-full overflow-hidden rounded-[2rem]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/homepage/photos/bridge-wide.webp"
                  alt="Pranav Foundation project work"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="min-w-0">
              <p className="font-accent italic text-xl md:text-2xl leading-snug text-ink-green">
                "{t.quote}"
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-cream">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.photo} alt={t.name} className="h-full w-full object-cover" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-ink-green">{t.name}</p>
                  <p className="font-heading text-sm text-ink-green/60">{t.title}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-2">
            {testimonials.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setI(idx)}
                aria-label={`Show testimonial ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  idx === i ? "w-7 bg-leaf" : "w-2.5 bg-ink-green/20"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-green/20 text-ink-green hover:bg-ink-green hover:text-cream transition-colors"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-green/20 text-ink-green hover:bg-ink-green hover:text-cream transition-colors"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
