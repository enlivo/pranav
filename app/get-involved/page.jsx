import Reveal from "@/components/ui/Reveal";
import ArchFrame from "@/components/ui/ArchFrame";
import ToranDivider from "@/components/ui/ToranDivider";
import BridgeEdge from "@/components/ui/BridgeEdge";
import MotifCluster from "@/components/ui/MotifCluster";

export const metadata = {
  title: "Get Involved — Pranav Foundation",
  description: "Volunteer, donate or partner with Pranav Foundation's programmes across Karnataka.",
};

const WAYS = [
  {
    title: "Volunteer",
    body: "Teach English or conversational skills, run basic computer classes, help with hygiene and reusable-pad awareness, join school cleaning and painting days, or help run a stationery distribution drive.",
    cta: "Contact us to volunteer",
    href: "/contact",
    bg: "#F47E28",
    fg: "#FBF8F2",
    photo: "/homepage/photos/whatwedo-education.webp",
    alt: "Inauguration of a Pranav Foundation Smart Shala digital classroom",
  },
  {
    title: "Donate",
    body: "Your contribution funds the next dialysis cycle, digital classroom or clean-water project. See how your donation is used and how to get in touch about giving.",
    cta: "Go to Donate",
    href: "/donate",
    bg: "#4BAE44",
    fg: "#FBF8F2",
    photo: "/homepage/photos/bridge-wide.webp",
    alt: "Villagers and Pranav Foundation volunteers crossing the newly built Pranava Sethu suspension footbridge",
  },
  {
    title: "Partner with us",
    body: "We work with companies, trusts and institutions on CSR projects, equipment donations and on-ground implementation — see our current supporters and partners.",
    cta: "See our supporters",
    href: "/supporters",
    bg: "#00521A",
    fg: "#FBF8F2",
    photo: "/homepage/photos/whatwedo-culture.webp",
    alt: "A Yakshagana performer on stage at a Pranav Foundation-supported cultural event",
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      {/* Split hero with arch photo */}
      <section className="relative overflow-hidden bg-ink-green pt-40 pb-20 md:pt-48 md:pb-28">
        <MotifCluster corner="top-right" tone="#4BAE44" />
        <MotifCluster corner="bottom-left" tone="#F6CE40" size={80} count={4} />
        <div className="relative z-10 mx-auto max-w-content px-6 grid md:grid-cols-[1.05fr_0.95fr] gap-12 md:gap-16 items-center">
          <Reveal>
            <span className="block font-heading text-sm font-semibold uppercase tracking-wide text-leaf">
              Get involved
            </span>
            <h1 className="mt-4 font-heading font-semibold text-4xl leading-[1.04] text-cream md:text-6xl">
              Make a real difference in the lives of children and communities from poor
              villages.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/75">
              Access to education, health and clean environments is expanding, but many
              communities are still waiting. Here&rsquo;s how you can help.
            </p>
          </Reveal>
          <Reveal type="mask" index={1} className="mx-auto w-full max-w-sm md:max-w-none">
            <ArchFrame
              src="/homepage/photos/feature-classroom.webp"
              alt="Students at a government school assembly hall during the inauguration of a Pranav Foundation Smart Shala digital classroom"
              ratio="3 / 4"
              tone="#F6CE40"
            />
          </Reveal>
        </div>
        <BridgeEdge fill="#FBF8F2" />
      </section>

      {/* Large colour bands — one per way to help, photo on the right */}
      {WAYS.map((w, i) => (
        <section key={w.title} style={{ backgroundColor: w.bg }} className="relative overflow-hidden">
          <div className="mx-auto max-w-content px-6 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center">
            <Reveal index={i}>
              <h2 className="font-heading font-semibold text-2xl md:text-3xl mb-4" style={{ color: w.fg }}>
                {w.title}
              </h2>
              <p className="max-w-md leading-relaxed mb-6" style={{ color: w.fg, opacity: 0.9 }}>
                {w.body}
              </p>
              <a
                href={w.href}
                className="btn-fill inline-flex w-fit items-center gap-2 rounded px-6 py-3 font-heading text-sm font-semibold"
                style={{ "--btn-fill-bg": "#FBF8F2", "--btn-fill-fg": w.bg, color: w.fg, border: `1px solid ${w.fg}` }}
              >
                {w.cta}
                <span className="btn-arrow">→</span>
              </a>
            </Reveal>
            <Reveal type="mask" index={i + 1} className="card-hover">
              <div className="card-img-zoom overflow-hidden rounded-2xl aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.photo} alt={w.alt} loading="lazy" className="h-full w-full object-cover" />
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <ToranDivider />

      <section className="bg-ink-green py-section">
        <div className="mx-auto max-w-content px-6 grid md:grid-cols-2 gap-10">
          <div>
            <Reveal as="h2" className="font-heading font-semibold text-h2 text-cream mb-4">
              Why volunteer with us?
            </Reveal>
            <ul className="space-y-3 text-cream/75">
              {[
                "Mutual learning opportunities",
                "Meet new people and have new experiences",
                "Develop valuable, transferable skills",
                "Make a tangible difference in a community",
              ].map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <Reveal index={1} className="organic-text-2" style={{ "--organic-bg": "rgba(251,248,242,0.1)" }}>
            <h3 className="font-heading font-semibold text-xl text-cream mb-3">
              A typical commitment
            </h3>
            <p className="text-cream/70 leading-relaxed">
              Most of our programmes run long-term, so we ask volunteers for a meaningful,
              ongoing commitment rather than a single one-off visit — though event days
              (health camps, clean-up drives, cultural events) are also a good way to start.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
