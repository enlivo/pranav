import mediaMap from "@/content/homepage/media-map.json";
import supporters from "@/content/homepage/supporters.json";

export const metadata = { title: "Media check — Pranav Foundation" };

const DESKTOP_W = 640;
const MOBILE_W = 220;

export default function MediaCheckPage() {
  const slots = Object.entries(mediaMap);

  return (
    <main className="min-h-screen bg-cream px-6 py-14 font-heading text-ink-green">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-semibold mb-2">Homepage media check</h1>
        <p className="text-ink-green/70 mb-10 max-w-2xl">
          Every image slot used on the homepage, shown at its configured aspect
          ratio and focal point, at a desktop width and a mobile width, so
          cropping and focal points can be reviewed before this goes further.
          Not for the public site.
        </p>

        <section className="mb-16 rounded border border-orange/40 bg-orange/10 p-6">
          <h2 className="font-semibold text-lg mb-2">
            Correction — some &quot;logo&quot; files were actually testimonials
          </h2>
          <p className="text-sm text-ink-green/80 leading-relaxed">
            A text search of the extracted markdown found no real testimonial
            quote, so the quote section was initially left out. On closer
            inspection, 11 files in the WordPress media library&apos;s{" "}
            <code>logos/</code> folder — generically named{" "}
            <code>logo-1-UST.png</code>, <code>logo-3-NCC.png</code>, etc. —
            turned out to be real testimonial cards (text baked into the
            image, so invisible to a text search), each with a named,
            attributed quote: an MP, a Justice, a Padmashri awardee, Gurudev
            Sri Sri Ravishankar, and others. 9 of these had been wrongly
            pulled into the supporter-logo marquee as if they were company
            logos — they&apos;ve been removed from it. The quote section now
            uses one of these (Sri Sri Ravishankar) with a cropped photo and
            the quote typed out as real text. The other 10 testimonials are
            not yet used anywhere — worth a dedicated testimonials section or
            page later.
          </p>
        </section>

        <div className="space-y-14">
          {slots.map(([slot, entry]) => (
            <div key={slot} className="border-t border-ink-green/15 pt-8">
              <div className="flex flex-wrap items-baseline gap-3 mb-1">
                <h2 className="text-xl font-semibold">{slot}</h2>
                <GradeBadge grade={entry.grade} />
                <span className="text-xs text-ink-green/50">ratio {entry.ratio}</span>
                <span className="text-xs text-ink-green/50">focal {entry.focal || "n/a"}</span>
              </div>
              <p className="text-sm text-ink-green/70 mb-1 max-w-2xl">{entry.alt}</p>
              {entry.source && (
                <p className="text-xs text-ink-green/40 mb-4 font-mono break-all">
                  source: {entry.source}
                </p>
              )}
              {!entry.source && <div className="mb-4" />}

              <div className="flex flex-wrap items-end gap-8">
                <Crop label="Desktop" width={DESKTOP_W} entry={entry} />
                <Crop label="Mobile" width={MOBILE_W} entry={entry} />
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-ink-green/15 pt-8 mt-14">
          <h2 className="text-xl font-semibold mb-1">Supporter logos ({supporters.length})</h2>
          <p className="text-sm text-ink-green/70 mb-6 max-w-2xl">
            Used in the marquee. Logos load at natural size, contain (never
            cropped or stretched).
          </p>
          <div className="flex flex-wrap gap-6 bg-white rounded p-6">
            {supporters.map((logo) => (
              <div key={logo.name} className="flex flex-col items-center gap-2 w-28">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logo.src} alt={logo.name} className="h-12 w-28 object-contain" />
                <span className="text-xs text-ink-green/60 text-center">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

function GradeBadge({ grade }) {
  const colors = {
    A: "bg-leaf text-cream",
    B: "bg-yellow text-ink-green",
    C: "bg-orange text-cream",
  };
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded ${colors[grade] || "bg-ink-green/10"}`}>
      Grade {grade || "?"}
    </span>
  );
}

function Crop({ label, width, entry }) {
  const height = Math.round(width / ratioToNumber(entry.ratio));
  return (
    <div>
      <p className="text-xs text-ink-green/50 mb-1.5">{label} · {width}×{height}</p>
      <div
        className="relative overflow-hidden rounded bg-ink-green/10"
        style={{ width, height }}
      >
        {entry.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={entry.src}
            alt={entry.alt}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: entry.focal }}
          />
        ) : (
          <div className="media-placeholder absolute inset-0 text-[10px]">
            {entry.alt}
          </div>
        )}
      </div>
    </div>
  );
}

function ratioToNumber(ratio) {
  const [a, b] = ratio.split("/").map((n) => parseFloat(n.trim()));
  return a / b;
}
