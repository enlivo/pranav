import mediaMap from "@/content/homepage/media-map.json";

/**
 * Renders a graded media slot from media-map.json.
 * A null/missing src renders a dashed placeholder with its shoot spec —
 * never a broken image.
 */
export default function Img({ slot, className = "", imgClassName = "", sizes, priority, fill = false, style }) {
  const entry = mediaMap[slot];

  if (!entry || !entry.src) {
    return (
      <div
        className={`media-placeholder ${className}`}
        style={{ ...(fill ? null : { aspectRatio: entry?.ratio || "4 / 3" }), ...style }}
      >
        {entry?.alt || `Image needed: ${slot}`}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ ...(fill ? null : { aspectRatio: entry.ratio }), ...style }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={entry.src}
        alt={entry.alt || ""}
        loading={priority ? "eager" : "lazy"}
        className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        style={{ objectPosition: entry.focal || "50% 50%" }}
      />
    </div>
  );
}

export function getMedia(slot) {
  return mediaMap[slot];
}
