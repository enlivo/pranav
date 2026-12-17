"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import copy from "@/content/homepage/copy.json";
import mediaMap from "@/content/homepage/media-map.json";
import MotifCluster from "@/components/ui/MotifCluster";

export default function HeroZoom() {
  const rootRef = useRef(null);
  const introFadeRefs = useRef([]); // headline text + sub, fade out first
  const circleRef = useRef(null);
  const subRef = useRef(null);
  const scrimRef = useRef(null);
  const captionRef = useRef(null);

  const { preWord, accentWord, postWord, sub, caption } = copy.hero;
  const zoomMedia = mediaMap["hero-zoom"];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.set(subRef.current, { opacity: 0, y: 16 });
      gsap.set(captionRef.current, { opacity: 0, y: 12 });
      const intro = gsap.timeline({ delay: 0.15 });
      intro.to(subRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.3);

      // One pinned sequence: the headline fades, the photo badge after
      // "bridge" scales up to take over the screen, then a caption reveals.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "+=210%",
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.to(subRef.current, { opacity: 0, duration: 0.2 }, 0)
        .to(introFadeRefs.current, { opacity: 0, duration: 0.3 }, 0.05)
        .to(circleRef.current, { scale: 16, duration: 1.3, ease: "power1.inOut" }, 0.15)
        .to(scrimRef.current, { opacity: 1, duration: 0.3 }, 1.35)
        .to(captionRef.current, { opacity: 1, y: 0, duration: 0.5 }, 1.55);

      // Keep the fixed header out of the way of the pinned headline/photo.
      const header = document.getElementById("site-header");
      if (header) {
        gsap.timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "+=210%",
            scrub: 0.3,
          },
        })
          .to(header, { opacity: 0, duration: 0.15 }, 0)
          .to(header, { opacity: 0, duration: 1.9 }, 0.15)
          .to(header, { opacity: 1, duration: 0.15 }, 2.05);
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const addIntroFade = (el) => {
    if (el && !introFadeRefs.current.includes(el)) introFadeRefs.current.push(el);
  };

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative h-screen w-full overflow-hidden bg-ink-green"
    >
      <HeroMotifPattern />
      <MotifCluster corner="top-right" tone="#4BAE44" />
      <MotifCluster corner="bottom-left" tone="#F6CE40" />

      <div className="relative z-10 mx-auto flex h-full max-w-content flex-col items-center justify-center px-6 text-center">
        <h1 className="font-heading font-semibold text-cream text-hero-mobile md:text-hero tracking-tight">
          <span ref={addIntroFade} className="inline">{preWord}</span>
          <span className="accent-word relative inline-block text-orange">
            <span ref={addIntroFade} className="inline">{accentWord}</span>
          </span>
          <span
            ref={circleRef}
            className="relative inline-block h-[0.5em] w-[0.5em] align-middle overflow-hidden rounded-full mx-2"
            style={{ transformOrigin: "50% 55%" }}
          >
            {zoomMedia?.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={zoomMedia.src}
                alt={zoomMedia.alt}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: zoomMedia.focal }}
              />
            ) : (
              <span className="absolute inset-0 bg-leaf" />
            )}
          </span>
          <span ref={addIntroFade} className="inline">{postWord}</span>
        </h1>
        <p ref={subRef} className="mt-8 max-w-xl text-cream/80 font-heading text-lg md:text-xl">
          {sub}
        </p>
      </div>

      {/* Scrim + caption reveal over the now-fullscreen photo, same photo layer */}
      <div ref={scrimRef} className="absolute inset-0 z-20 bg-ink-green/35 opacity-0" />
      <div className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-center px-6 pb-12 md:pb-16">
        <p
          ref={captionRef}
          className="font-heading text-sm md:text-base tracking-wide uppercase text-cream/85"
        >
          {caption}
        </p>
      </div>
    </section>
  );
}

function HeroMotifPattern() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 h-full w-full opacity-[0.07]"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="heroLeafPattern" width="90" height="90" patternUnits="userSpaceOnUse">
          <path d="M20 70C14 50 26 32 50 30c2 24-14 40-30 40Z" fill="#FBF8F2" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#heroLeafPattern)" />
    </svg>
  );
}
