"use client";

import { useState } from "react";

/**
 * Shows a YouTube thumbnail + play button; the real <iframe> (and the
 * YouTube player script it pulls in) only loads once the user clicks.
 */
export default function YouTubeFacade({ id, title, className = "", large = false }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className={`relative aspect-video w-full overflow-hidden ${className}`}>
        <iframe
          src={`https://www.youtube.com/embed/${id}?autoplay=1`}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className={`group card-hover card-img-zoom relative aspect-video w-full overflow-hidden text-left rounded ${className}`}
      aria-label={`Play ${title}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
        alt={title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink-green/25 group-hover:bg-ink-green/15 transition-colors" />
      <span
        className={`absolute inset-0 flex items-center justify-center`}
      >
        <span
          className={`flex items-center justify-center rounded-full bg-cream/95 shadow-sm transition-transform group-hover:scale-110 ${
            large ? "h-20 w-20" : "h-14 w-14"
          }`}
        >
          <svg viewBox="0 0 24 24" className={large ? "h-8 w-8" : "h-5 w-5"} fill="#1D2E23">
            <path d="M8 5v14l11-7Z" />
          </svg>
        </span>
      </span>
      {title ? (
        <span className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink-green/80 to-transparent p-4">
          <span className="font-heading text-sm font-medium text-cream line-clamp-2">
            {title}
          </span>
        </span>
      ) : null}
    </button>
  );
}
