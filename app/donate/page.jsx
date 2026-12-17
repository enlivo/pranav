import Reveal from "@/components/ui/Reveal";
import ArchFrame from "@/components/ui/ArchFrame";
import ToranDivider from "@/components/ui/ToranDivider";
import BridgeEdge from "@/components/ui/BridgeEdge";
import MotifCluster from "@/components/ui/MotifCluster";
import ourWork from "@/content/our-work.json";
import copy from "@/content/homepage/copy.json";

export const metadata = {
  title: "Donate — Pranav Foundation",
  description: "Support Pranav Foundation's work in health, education, environment and culture.",
};

const BANDS = [
  {
    key: "health",
    label: "Health",
    bg: "#F47E28",
    fg: "#FBF8F2",
    slugs: ["health", "dialysis-centres"],
    photo: "/homepage/photos/whatwedo-health.webp",
    alt: "Free medical and eyewear camp held by Pranav Foundation",
  },
  {
    key: "education",
    label: "Education",
    bg: "#F6CE40",
    fg: "#1D2E23",
    slugs: ["education", "smart-shala"],
    photo: "/homepage/photos/whatwedo-education.webp",
    alt: "Inauguration of a Pranav Foundation Smart Shala digital classroom",
  },
  {
    key: "environment",
    label: "Environment",
    bg: "#4BAE44",
    fg: "#FBF8F2",
    slugs: ["environment", "disaster-relief"],
    photo: "/homepage/photos/whatwedo-environment.webp",
    alt: "Installing an RO drinking water plant at a government school",
  },
  {
    key: "culture",
    label: "Culture",
    bg: "#00521A",
    fg: "#FBF8F2",
    slugs: ["culture", "suraksha-plus"],
    photo: "/homepage/photos/whatwedo-culture.webp",
    alt: "A Yakshagana performer on stage at a Pranav Foundation-supported cultural event",
  },
];

export default function DonatePage() {
  const { phones, emails } = copy.meta;
  const bySlug = Object.fromEntries(ourWork.map((w) => [w.slug, w]));

  return (
    <>
      {/* Split hero with arch photo */}
      <section className="relative overflow-hidden bg-ink-green pt-40 pb-20 md:pt-48 md:pb-28">
        <MotifCluster corner="top-right" tone="#4BAE44" />
        <MotifCluster corner="bottom-left" tone="#F6CE40" size={80} count={4} />
        <div className="relative z-10 mx-auto max-w-content px-6 grid md:grid-cols-[1.05fr_0.95fr] gap-12 md:gap-16 items-center">
          <Reveal>
            <span className="block font-heading text-sm font-semibold uppercase tracking-wide text-leaf">
              Donate
            </span>
            <h1 className="mt-4 font-heading font-semibold text-4xl leading-[1.04] text-cream md:text-6xl">
              Your contribution funds the next project.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/75">
              Every donation goes toward an active programme — a dialysis cycle, a digital
              classroom, a clean-water installation, or a cultural event that honours a
              teacher or artist.
            </p>
          </Reveal>
          <Reveal type="mask" index={1} className="mx-auto w-full max-w-sm md:max-w-none">
            <ArchFrame
              src="/homepage/photos/bridge-archway.webp"
              alt="Marigold-decorated archway at the opening of the Pranava Sethu footbridge over the Umble River, Athyadi"
              ratio="3 / 4"
              tone="#F47E28"
            />
          </Reveal>
        </div>
        <BridgeEdge fill="#FBF8F2" />
      </section>

      {/* Large colour bands — what your donation supports, photo on the right */}
      {BANDS.map((band, i) => (
        <section key={band.key} style={{ backgroundColor: band.bg }} className="relative overflow-hidden">
          <div className="mx-auto max-w-content px-6 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center">
            <Reveal index={i}>
              <h2
                className="font-heading font-semibold text-2xl md:text-3xl mb-6"
                style={{ color: band.fg }}
              >
                {band.label}
              </h2>
              <div className="space-y-5">
                {band.slugs.map((slug) => {
                  const w = bySlug[slug];
                  if (!w) return null;
                  return (
                    <a
                      key={slug}
                      href={`/our-work/${slug}`}
                      className="link-arrow group block"
                      style={{ color: band.fg }}
                    >
                      <p className="card-title-underline inline font-heading font-semibold text-lg">
                        {w.title}
                      </p>
                      <p className="mt-1 text-sm opacity-80 leading-snug max-w-md" style={{ color: band.fg }}>
                        {w.dek}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1 text-sm font-heading font-semibold">
                        Find out more <span className="btn-arrow">→</span>
                      </span>
                    </a>
                  );
                })}
              </div>
            </Reveal>
            <Reveal type="mask" index={i + 1} className="card-hover">
              <div className="card-img-zoom overflow-hidden rounded-2xl aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={band.photo} alt={band.alt} loading="lazy" className="h-full w-full object-cover" />
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <ToranDivider />

      {/* How to donate — kept as the existing oval text box */}
      <section className="bg-cream py-section">
        <div className="mx-auto max-w-content px-6">
          <Reveal
            className="organic-text-1 mx-auto max-w-2xl"
            style={{ "--organic-bg": "#1D2E23", paddingBottom: "26%" }}
          >
            <h2 className="font-heading font-semibold text-2xl text-cream mb-4">How to donate</h2>
            <p className="text-cream/75 leading-relaxed mb-6">
              We're setting up a secure online payment option for this new site. Until it's
              live, please reach out to us directly to arrange a donation — by cheque, bank
              transfer or another method that works for you — and we'll confirm the details
              and send a receipt.
            </p>
            <div className="space-y-3">
              {phones.map((p) => (
                <a
                  key={p}
                  href={`tel:${p.replace(/\s+/g, "")}`}
                  className="block font-heading text-cream hover:text-leaf transition-colors"
                >
                  {p}
                </a>
              ))}
              {emails.map((e) => (
                <a
                  key={e}
                  href={`mailto:${e}`}
                  className="block font-heading text-cream hover:text-leaf transition-colors"
                >
                  {e}
                </a>
              ))}
            </div>
            <p className="mt-6 text-sm text-cream/50">
              In-kind donations (books, stationery, equipment) are also welcome where an
              active project needs them — ask us what's currently needed.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
