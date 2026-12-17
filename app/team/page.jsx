import Reveal from "@/components/ui/Reveal";
import ArchFrame from "@/components/ui/ArchFrame";
import ToranDivider from "@/components/ui/ToranDivider";
import BridgeEdge from "@/components/ui/BridgeEdge";
import MotifCluster from "@/components/ui/MotifCluster";
import team from "@/content/team.json";

export const metadata = {
  title: "Team & Advisory Board — Pranav Foundation",
  description: "The trustees, program team and honorary advisory board behind Pranav Foundation's work across Karnataka.",
};

const GROUP_TONES = {
  trustees: "#F47E28",
  team: "#F6CE40",
  advisory: "#4BAE44",
};

function PersonCard({ p, tone }) {
  return (
    <div className="card-hover text-center">
      <ArchFrame
        src={p.photo}
        alt={p.name}
        ratio="1 / 1"
        tone={tone}
        offset={false}
        archDepth={34}
        className="card-img-zoom mx-auto w-full max-w-[9rem]"
      />
      <p className="mt-4 font-heading font-semibold text-ink-green">{p.name}</p>
      {p.qualification ? (
        <p className="font-heading text-xs uppercase tracking-wide text-ink-green/50">{p.qualification}</p>
      ) : null}
      {/* Role is always visible — never hidden behind hover, so it reads the
          same on touch devices. The underline is the hover enhancement. */}
      <p className="mt-1.5 flex items-center justify-center gap-1.5 text-sm text-ink-green/70 leading-snug">
        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: tone }} />
        <span className="card-title-underline inline-block">{p.role}</span>
      </p>
    </div>
  );
}

function PersonGrid({ people, tone }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-8 gap-y-10">
      {people.map((p) => (
        <PersonCard key={p.name} p={p} tone={tone} />
      ))}
    </div>
  );
}

export default function TeamPage() {
  return (
    <>
      {/* No real wide group photo exists in the media library for this page,
          so the honest hero is typographic (dark opening + motifs), matching
          the About page's identity rather than mislabeling an unrelated
          project photo as a "team photo". */}
      <section className="relative overflow-hidden bg-ink-green pt-40 pb-20 md:pt-48 md:pb-24">
        <MotifCluster corner="top-right" tone="#4BAE44" />
        <MotifCluster corner="bottom-left" tone="#F6CE40" size={80} count={4} />
        <div className="relative z-10 mx-auto max-w-content px-6">
          <Reveal as="span" className="block font-heading text-sm font-semibold uppercase tracking-wide text-leaf">
            Who we are
          </Reveal>
          <Reveal as="h1" index={1} className="mt-4 max-w-3xl font-heading font-semibold text-5xl leading-[1.03] text-cream md:text-7xl">
            Team &amp; Advisory Board
          </Reveal>
          <Reveal as="p" index={2} className="mt-6 max-w-xl text-lg text-cream/75 leading-relaxed">
            The trustees and program team who run Pranav Foundation day to day, and the
            honorary advisors who guide our work.
          </Reveal>
        </div>
        <BridgeEdge fill="#FBF8F2" />
      </section>

      <section className="bg-cream py-section">
        <div className="mx-auto max-w-content px-6">
          <Reveal as="h2" className="font-heading font-semibold text-h2 text-ink-green mb-10">
            Trustees
          </Reveal>
          <PersonGrid people={team.trustees} tone={GROUP_TONES.trustees} />
        </div>
      </section>

      <ToranDivider />

      <section className="relative overflow-hidden bg-sand py-section">
        <div className="relative z-10 mx-auto max-w-content px-6">
          <Reveal as="h2" className="font-heading font-semibold text-h2 text-ink-green mb-10">
            Program Team
          </Reveal>
          <PersonGrid people={team.team} tone={GROUP_TONES.team} />
        </div>
      </section>

      <ToranDivider />

      <section className="bg-cream py-section">
        <div className="mx-auto max-w-content px-6">
          <Reveal as="h2" className="font-heading font-semibold text-h2 text-ink-green mb-4">
            Honorary Advisory Board
          </Reveal>
          <Reveal as="p" index={1} className="max-w-2xl text-ink-green/70 mb-10">
            Leaders in education, health and industry who advise Pranav Foundation without a
            formal executive role.
          </Reveal>
          <PersonGrid people={team.advisory} tone={GROUP_TONES.advisory} />
        </div>
      </section>
    </>
  );
}
