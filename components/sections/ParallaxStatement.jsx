"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import copy from "@/content/homepage/copy.json";
import mediaMap from "@/content/homepage/media-map.json";

export default function ParallaxStatement() {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);
  const boxRef = useRef(null);

  const media = mediaMap["parallax-field"];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { yPercent: -12 },
        {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        boxRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: boxRef.current, start: "top 85%" },
        }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrapRef} className="relative h-[70vh] md:h-[80vh] w-full overflow-hidden bg-ink-green">
      <div ref={imgRef} className="absolute inset-0 -top-[12%] h-[124%] w-full">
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

      <div
        ref={boxRef}
        className="absolute bottom-10 left-6 right-6 md:left-auto md:right-16 md:bottom-16 md:max-w-md rounded bg-deep-green p-8 md:p-10"
      >
        <p className="font-accent italic text-2xl md:text-3xl text-cream leading-snug">
          {copy.parallax.statement}
        </p>
        <p className="mt-4 text-sm text-cream/60 font-heading">
          {copy.parallax.source}
        </p>
      </div>
    </section>
  );
}
