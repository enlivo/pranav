import copy from "@/content/homepage/copy.json";
import mediaMap from "@/content/homepage/media-map.json";

const SLOTS = ["whatwedo-health", "whatwedo-education", "whatwedo-environment", "whatwedo-culture"];

/**
 * Stands in for a full-screen looping video of real work: no client video
 * clip in the source material was verified as our own footage (the one video
 * file we have is a third-party news broadcast, not ours — see QUESTIONS.md),
 * so per the brief's fallback this is a slow crossfade of the sharpest real
 * photos instead.
 */
export default function WorkReel() {
  const { lead, highlight } = copy.reel;

  return (
    <section className="relative h-screen w-full overflow-hidden bg-ink-green">
      {SLOTS.map((slot, i) => {
        const media = mediaMap[slot];
        return (
          <div
            key={slot}
            className="reel-slide absolute inset-0"
            style={{ animationDelay: `${i * -5}s` }}
          >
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
        );
      })}

      <div className="absolute inset-0 bg-gradient-to-t from-ink-green/80 via-ink-green/10 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-green/50 via-transparent to-transparent" />

      <div className="absolute inset-x-0 bottom-0 px-6 pb-16 md:pb-24">
        <div className="mx-auto max-w-content">
          <h2 className="font-heading font-semibold text-4xl sm:text-6xl md:text-7xl text-cream leading-[0.98] max-w-2xl">
            {lead} <span className="text-orange">{highlight}</span>
          </h2>
        </div>
      </div>

      <style>{`
        @keyframes reel-fade {
          0% { opacity: 0; }
          3% { opacity: 1; }
          23% { opacity: 1; }
          28% { opacity: 0; }
          100% { opacity: 0; }
        }
        .reel-slide {
          opacity: 0;
          animation: reel-fade 20s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .reel-slide { animation: none; opacity: 1; }
        }
      `}</style>
    </section>
  );
}
