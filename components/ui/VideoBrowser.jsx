"use client";

import { useEffect, useState } from "react";

/**
 * Real filter chips from each video's actual `group` field, a uniform
 * thumbnail grid, and a click-to-open lightbox modal (the player iframe only
 * loads once a video is opened).
 */
export default function VideoBrowser({ videos, groups }) {
  const [active, setActive] = useState("All");
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") setOpen(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const filtered = active === "All" ? videos : videos.filter((v) => v.group === active);

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2">
        {["All", ...groups].map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setActive(g)}
            className={`rounded-full border px-4 py-1.5 font-heading text-sm font-medium transition-colors ${
              active === g
                ? "border-leaf bg-leaf text-ink-green"
                : "border-ink-green/15 text-ink-green/60 hover:border-ink-green/30 hover:text-ink-green"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-ink-green/50">No videos in this group.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setOpen(v)}
              aria-label={`Play ${v.title}`}
              className="group card-hover card-img-zoom relative block aspect-video w-full overflow-hidden rounded text-left"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`}
                alt={v.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-ink-green/25 transition-colors group-hover:bg-ink-green/15" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream/95 shadow-sm transition-transform group-hover:scale-110">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#1D2E23">
                    <path d="M8 5v14l11-7Z" />
                  </svg>
                </span>
              </span>
              <span className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink-green/80 to-transparent p-4">
                <span className="card-title-underline inline font-heading text-sm font-medium text-cream">
                  {v.title}
                </span>
                {v.duration ? <span className="mt-1 block text-xs text-cream/70">{v.duration}</span> : null}
              </span>
            </button>
          ))}
        </div>
      )}

      {open ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-green/90 p-4"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setOpen(null)}
            aria-label="Close"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-cream/20"
          >
            ✕
          </button>
          <div
            className="aspect-video w-full max-w-3xl overflow-hidden rounded bg-ink-green"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube.com/embed/${open.id}?autoplay=1`}
              title={open.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
