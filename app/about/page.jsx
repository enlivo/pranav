import MotifCluster from "@/components/ui/MotifCluster";
import ArchFrame from "@/components/ui/ArchFrame";
import ToranDivider from "@/components/ui/ToranDivider";
import BridgeEdge from "@/components/ui/BridgeEdge";
import Reveal from "@/components/ui/Reveal";
import mediaMap from "@/content/homepage/media-map.json";

export const metadata = {
  title: "About Us — Pranav Foundation",
  description: "Pranav Foundation is a Bengaluru charitable trust working on education, health, environment and culture across Karnataka.",
};

const SDGS = [
  "SDG 1 — No Poverty",
  "SDG 3 — Good Health and Well-Being",
  "SDG 4 — Quality Education",
  "SDG 15 — Life on Land",
  "SDG 6 — Clean Water and Sanitation",
  "SDG 13 — Climate Action",
  "SDG 8 — Decent Work and Economic Growth",
];

export default function AboutPage() {
  const archPhoto = mediaMap["hero-zoom"];
  const fullWidthPhoto = mediaMap["feature-card"];

  return (
    <>
      {/* Dark opening, very large headline */}
      <section className="relative overflow-hidden bg-ink-green pt-40 pb-24 md:pt-48 md:pb-32">
        <MotifCluster corner="top-right" tone="#4BAE44" />
        <MotifCluster corner="bottom-left" tone="#F6CE40" size={80} count={4} />
        <div className="relative z-10 mx-auto max-w-content px-6">
          <Reveal as="span" className="block font-heading text-sm font-semibold uppercase tracking-wide text-leaf">
            About us
          </Reveal>
          <Reveal
            as="h1"
            index={1}
            className="mt-4 max-w-4xl font-heading font-semibold text-5xl leading-[1.02] text-cream md:text-7xl"
          >
            A hand of support is more than a gesture — it&rsquo;s true humanity.
          </Reveal>
        </div>
        <BridgeEdge fill="#FBF8F2" />
      </section>

      {/* Arch photo beside large text with coloured key words */}
      <section className="bg-cream py-section">
        <div className="mx-auto max-w-content px-6 grid md:grid-cols-[0.8fr_1.2fr] gap-12 md:gap-16 items-center">
          <Reveal type="mask" className="mx-auto w-full max-w-sm md:max-w-none">
            <ArchFrame src={archPhoto.src} alt={archPhoto.alt} ratio="3 / 4" tone="#F47E28" />
          </Reveal>
          <Reveal index={1}>
            <p className="font-accent text-3xl md:text-[2.75rem] leading-tight text-ink-green">
              We work in <span className="text-orange">health</span>,{" "}
              <span className="rounded-sm bg-yellow/90 px-1.5 text-ink-green">education</span>,{" "}
              <span className="text-leaf">environment</span> and{" "}
              <span className="text-deep-green">culture</span> — real projects for
              underserved communities across Karnataka.
            </p>
            <p className="mt-8 text-lg text-ink-green/70 leading-relaxed">
              Pranav Foundation is a charitable trust registered under the Indian Trusts Act
              1882 (Reg. No: JAY-4-00309-2023-24), established on 26 April 2021 — just one
              day before the second COVID-19 lockdown in India.
            </p>
          </Reveal>
        </div>
      </section>

      <ToranDivider />

      {/* Our story detail */}
      <section className="bg-cream pb-section">
        <div className="mx-auto max-w-content px-6">
          <Reveal as="h2" className="font-heading font-semibold text-h2 text-ink-green mb-6">
            Our story
          </Reveal>
          <Reveal index={1} className="max-w-3xl space-y-5 text-lg text-ink-green/80 leading-relaxed">
            <p>
              Our mission is to uplift the underprivileged through education, health,
              environmental and animal welfare initiatives. We&rsquo;ve grown from an
              emergency COVID-care response into an umbrella for long-term, high-value
              projects: digital classrooms and computer labs in government schools, dialysis
              centres attached to government hospitals, clean water and waste-management
              initiatives, and cultural programmes that honour local artists and teachers.
            </p>
            <p>
              We work primarily in rural villages across Karnataka, alongside government
              schools, hospitals and panchayats. Our journey is a testament to the
              transformative power of collective action — we aim to inspire a world where
              compassion and kindness prevail.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Full-width photo */}
      <Reveal type="mask" as="section" className="relative h-[46vh] min-h-[280px] md:h-[56vh]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={fullWidthPhoto.src}
          alt={fullWidthPhoto.alt}
          loading="lazy"
          className="h-full w-full object-cover"
          style={{ objectPosition: fullWidthPhoto.focal || "50% 50%" }}
        />
      </Reveal>

      {/* Vision and mission */}
      <section className="relative overflow-hidden bg-cream py-section">
        <div className="mx-auto max-w-content px-6">
          <Reveal className="organic-text-1" style={{ "--organic-bg": "#F2EBD9" }}>
            <div className="organic-photo-1">
              <MotifCluster corner="top-right" tone="#F58220" size={56} count={3} className="translate-y-10" />
            </div>
            <div className="relative grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-heading font-semibold text-xl text-ink-green mb-2">Our vision</h3>
                <p className="text-ink-green/75">
                  To leave a sustainable world for future mankind and a safer environment.
                </p>
              </div>
              <div>
                <h3 className="font-heading font-semibold text-xl text-ink-green mb-2">Our mission</h3>
                <p className="text-ink-green/75">
                  To uplift livelihoods through active participation in initiatives promoting
                  culture, health, education and the environment — inspiring optimism and
                  driving positive change for a better future.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink-green py-section">
        <div className="relative z-10 mx-auto max-w-content px-6">
          <Reveal as="h2" className="font-heading font-semibold text-h2 text-cream mb-4">
            What we work toward
          </Reveal>
          <Reveal as="p" index={1} className="max-w-2xl text-cream/70 mb-10">
            Our programmes align with these UN Sustainable Development Goals.
          </Reveal>
          <Reveal index={2} className="flex flex-wrap gap-3">
            {SDGS.map((s) => (
              <span
                key={s}
                className="rounded-full border border-cream/25 px-5 py-2.5 text-sm font-heading text-cream/90"
              >
                {s}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-section">
        <div className="mx-auto max-w-content px-6 text-center">
          <Reveal as="h2" className="font-heading font-semibold text-h2 text-ink-green mb-4">
            Want to know who runs this?
          </Reveal>
          <Reveal as="p" index={1} className="max-w-xl mx-auto text-ink-green/70 mb-8">
            Meet the trustees, program team and honorary advisors behind Pranav Foundation.
          </Reveal>
          <a
            href="/team"
            className="btn-fill inline-flex items-center gap-2 rounded bg-ink-green px-7 py-3 font-heading font-semibold text-cream"
            style={{ "--btn-fill-bg": "#00521A", "--btn-fill-fg": "#FBF8F2" }}
          >
            Team &amp; Advisory Board
            <span className="btn-arrow">→</span>
          </a>
        </div>
      </section>
    </>
  );
}
