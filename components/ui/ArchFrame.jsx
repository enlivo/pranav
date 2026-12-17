"use client";

/**
 * Temple-arch photo frame: a CSS border-radius arch (not a clip-path copy of
 * any reference site), with an optional offset outline ring behind it.
 */
export default function ArchFrame({
  src,
  alt = "",
  ratio = "3 / 4",
  tone = "#F47E28",
  offset = true,
  archDepth = 22,
  className = "",
  imgClassName = "",
}) {
  const archRadius = `50% 50% 0 0 / ${archDepth}% ${archDepth}% 0 0`;

  return (
    <div className={`relative ${className}`}>
      {offset ? (
        <div
          aria-hidden="true"
          className="absolute -bottom-4 -right-4 h-full w-full border-4"
          style={{ aspectRatio: ratio, borderRadius: archRadius, borderColor: tone }}
        />
      ) : null}
      <div
        className="relative h-full w-full overflow-hidden bg-sand"
        style={{ aspectRatio: ratio, borderRadius: archRadius }}
      >
        {src ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={src} alt={alt} loading="lazy" className={`h-full w-full object-cover ${imgClassName}`} />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs text-ink-green/40">
            {alt || "Image needed"}
          </div>
        )}
      </div>
    </div>
  );
}
