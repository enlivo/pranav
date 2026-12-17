import ourWork from "@/content/our-work.json";
import MotifCluster from "@/components/ui/MotifCluster";
import BridgeEdge from "@/components/ui/BridgeEdge";
import Reveal from "@/components/ui/Reveal";
import { MotifByName } from "@/components/ui/Motifs";

export const metadata = {
  title: "Our Work — Pranav Foundation",
  description: "Pranav Foundation's programmes across health, education, environment, disaster relief and culture in Karnataka.",
};

const ACCENT = {
  health: { hex: "#F47E28", fg: "#FBF8F2", motif: "drop" },
  "dialysis-centres": { hex: "#F47E28", fg: "#FBF8F2", motif: "drop" },
  education: { hex: "#F6CE40", fg: "#1D2E23", motif: "book" },
  "smart-shala": { hex: "#F6CE40", fg: "#1D2E23", motif: "book" },
  environment: { hex: "#4BAE44", fg: "#FBF8F2", motif: "sapling" },
  "disaster-relief": { hex: "#4BAE44", fg: "#FBF8F2", motif: "sapling" },
  culture: { hex: "#00521A", fg: "#FBF8F2", motif: "diya" },
  "suraksha-plus": { hex: "#00521A", fg: "#FBF8F2", motif: "diya" },
};

export default function OurWorkPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink-green pt-40 pb-24 md:pt-48 md:pb-28">
        <MotifCluster corner="top-right" tone="#4BAE44" />
        <MotifCluster corner="top-left" tone="#F6CE40" size={80} count={4} />
        <div className="relative z-10 mx-auto max-w-content px-6 text-center">
          <Reveal as="span" className="block font-heading text-sm font-semibold uppercase tracking-wide text-leaf">
            Our work
          </Reveal>
          <Reveal
            as="h1"
            index={1}
            className="mt-4 mx-auto max-w-2xl font-heading font-semibold text-4xl leading-[1.05] text-cream md:text-6xl"
          >
            Eight programmes, one purpose.
          </Reveal>
          <Reveal
            as="p"
            index={2}
            className="mt-6 mx-auto max-w-xl text-lg text-cream/75"
          >
            From dialysis centres to digital classrooms, every programme below is run on
            the ground with local hospitals, schools and partners.
          </Reveal>
        </div>
        <BridgeEdge fill="#FBF8F2" />
      </section>

      <section className="bg-cream py-section">
        <div className="mx-auto max-w-content px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {ourWork.map((w, i) => {
            const accent = ACCENT[w.slug] || ACCENT.health;
            return (
              <Reveal
                key={w.slug}
                as="a"
                href={`/our-work/${w.slug}`}
                index={i % 6}
                className="group relative flex flex-col justify-between overflow-hidden rounded-lg bg-ink-green p-7 min-h-[280px] transition-transform transition-shadow duration-500 ease-out hover:-translate-y-2 focus-visible:-translate-y-2 hover:[box-shadow:0_0_50px_-12px_var(--glow)] focus-visible:[box-shadow:0_0_50px_-12px_var(--glow)]"
                style={{ "--glow": accent.hex }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ backgroundColor: accent.hex }}
                />
                <div>
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full"
                    style={{ backgroundColor: `${accent.hex}1a` }}
                  >
                    <MotifByName name={accent.motif} color={accent.hex} className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 font-heading font-semibold text-2xl text-cream">
                    {w.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-cream/65">{w.dek}</p>
                </div>
                <span
                  className="btn-fill mt-6 inline-flex w-fit items-center gap-2 rounded px-5 py-2.5 font-heading text-sm font-semibold text-cream"
                  style={{ "--btn-fill-bg": accent.hex, "--btn-fill-fg": accent.fg, border: `1px solid ${accent.hex}66` }}
                >
                  Find out more
                  <span className="btn-arrow">→</span>
                </span>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
