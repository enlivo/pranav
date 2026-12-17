"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fades/rises (or unmasks) its children into view once scrolled near
 * viewport, via a single shared IntersectionObserver class toggle.
 * Reduced motion is handled purely in CSS (see .reveal-up / .reveal-mask),
 * so this component only ever needs to add the class — never to skip it.
 */
export default function Reveal({
  as: Tag = "div",
  type = "up",
  index = 0,
  className = "",
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const base = type === "mask" ? "reveal-mask" : "reveal-up";

  return (
    <Tag
      ref={ref}
      className={`${base} ${inView ? "is-in" : ""} ${className}`}
      style={{ "--i": index, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
