import copy from "@/content/homepage/copy.json";
import team from "@/content/team.json";
import posts from "@/content/posts.json";
import ArchFrame from "@/components/ui/ArchFrame";
import ToranDivider from "@/components/ui/ToranDivider";
import BridgeEdge from "@/components/ui/BridgeEdge";
import MotifCluster from "@/components/ui/MotifCluster";
import Reveal from "@/components/ui/Reveal";
import FilteredProjectList from "@/components/ui/FilteredProjectList";

export const metadata = {
  title: "Transparency — Pranav Foundation",
  description: "Pranav Foundation's registration details, trustees, advisory board, documents and completed projects.",
};

function PersonRow({ people }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-6 gap-y-10">
      {people.map((p, i) => (
        <Reveal as="div" index={i % 5} key={p.name} className="text-center">
          <ArchFrame src={p.photo} alt={p.name} ratio="1 / 1" offset={false} archDepth={32} className="mx-auto w-24 md:w-28" />
          <p className="mt-3 font-heading font-semibold text-sm text-ink-green">{p.name}</p>
          <p className="text-xs text-ink-green/60 leading-snug">{p.role}</p>
        </Reveal>
      ))}
    </div>
  );
}

export default function TransparencyPage() {
  const { address, phones, emails } = copy.meta;
  const projects = [...posts].sort((a, b) => (b.date || "").localeCompare(a.date || ""));

  return (
    <>
      {/* Dark opening */}
      <section className="relative overflow-hidden bg-ink-green pt-40 pb-20 md:pt-48 md:pb-24">
        <MotifCluster corner="top-right" tone="#4BAE44" />
        <div className="relative z-10 mx-auto max-w-content px-6">
          <Reveal as="span" className="block font-heading text-sm font-semibold uppercase tracking-wide text-leaf">
            Transparency
          </Reveal>
          <Reveal
            as="h1"
            index={1}
            className="mt-4 max-w-3xl font-heading font-semibold text-4xl leading-[1.05] text-cream md:text-6xl"
          >
            Registration, people and projects — in the open.
          </Reveal>
          <Reveal
            as="p"
            index={2}
            className="mt-5 max-w-2xl text-lg text-cream/75 font-heading leading-relaxed"
          >
            Everything below is verified against our own records: how we&rsquo;re registered,
            who runs the Foundation, the documents we can share, and the projects we&rsquo;ve
            completed.
          </Reveal>
        </div>
        <BridgeEdge fill="#FBF8F2" />
      </section>

      {/* Registration */}
      <section className="bg-cream py-section">
        <div className="mx-auto max-w-content px-6">
          <Reveal as="h2" className="font-heading font-semibold text-h2 text-ink-green mb-6">
            Registration
          </Reveal>
          <Reveal index={1} className="grid sm:grid-cols-2 gap-6 mb-4">
            <div className="bg-sand rounded p-6">
              <p className="font-heading text-xs font-semibold uppercase tracking-wide text-leaf mb-1">
                Legal structure
              </p>
              <p className="text-ink-green/80">
                Charitable trust, registered under the Indian Trusts Act 1882
              </p>
            </div>
            <div className="bg-sand rounded p-6">
              <p className="font-heading text-xs font-semibold uppercase tracking-wide text-leaf mb-1">
                Registration number
              </p>
              <p className="text-ink-green/80">JAY-4-00309-2023-24</p>
            </div>
            <div className="bg-sand rounded p-6">
              <p className="font-heading text-xs font-semibold uppercase tracking-wide text-leaf mb-1">
                Date established
              </p>
              <p className="text-ink-green/80">26 April 2021</p>
            </div>
            <div className="bg-sand rounded p-6">
              <p className="font-heading text-xs font-semibold uppercase tracking-wide text-leaf mb-1">
                Registered office
              </p>
              <p className="text-ink-green/80">{address}</p>
            </div>
          </Reveal>
          <p className="text-sm text-ink-green/50">
            80G / 12A / FCRA status is pending confirmation. Nothing is claimed here that we
            can&rsquo;t currently verify.
          </p>
        </div>
      </section>

      {/* Documents — real files only */}
      <section className="bg-sand py-section">
        <div className="mx-auto max-w-content px-6">
          <Reveal as="h2" className="font-heading font-semibold text-h2 text-ink-green mb-4">
            Documents
          </Reveal>
          <Reveal as="p" index={1} className="max-w-2xl text-ink-green/70 mb-8">
            Real, downloadable files only — we&rsquo;ll add registration certificates here
            once they&rsquo;re available to share.
          </Reveal>
          <Reveal
            index={2}
            className="card-hover flex flex-wrap items-center justify-between gap-4 rounded bg-cream p-6 max-w-xl"
          >
            <div>
              <p className="font-heading font-semibold text-ink-green">Pranav Foundation Brochure</p>
              <p className="text-sm text-ink-green/60">PDF · overview of our programmes</p>
            </div>
            <a
              href="/documents/Pranav-Foundation-Brochure.pdf"
              download
              className="btn-fill inline-flex items-center gap-2 rounded bg-ink-green px-5 py-2.5 font-heading text-sm font-semibold text-cream"
              style={{ "--btn-fill-bg": "#F47E28", "--btn-fill-fg": "#1D2E23" }}
            >
              Download
              <span className="btn-arrow">↓</span>
            </a>
          </Reveal>
        </div>
      </section>

      <ToranDivider />

      {/* Trustees */}
      <section className="bg-cream py-section">
        <div className="mx-auto max-w-content px-6">
          <Reveal as="h2" className="font-heading font-semibold text-h2 text-ink-green mb-10">
            Trustees
          </Reveal>
          <PersonRow people={team.trustees} />
        </div>
      </section>

      {/* Advisory board */}
      <section className="bg-sand py-section">
        <div className="mx-auto max-w-content px-6">
          <Reveal as="h2" className="font-heading font-semibold text-h2 text-ink-green mb-10">
            Honorary Advisory Board
          </Reveal>
          <PersonRow people={team.advisory} />
        </div>
      </section>

      {/* Completed projects, filterable */}
      <section className="relative overflow-hidden bg-ink-green py-section">
        <div className="relative z-10 mx-auto max-w-content px-6">
          <Reveal as="h2" className="font-heading font-semibold text-h2 text-cream mb-4">
            Completed projects &amp; activities
          </Reveal>
          <Reveal as="p" index={1} className="max-w-2xl text-cream/70 mb-10">
            Every entry below is a real, documented project or activity. Filter by year or
            topic — each links to its full story.
          </Reveal>
          <FilteredProjectList projects={projects} />
        </div>
      </section>

      {/* Contact */}
      <section className="bg-cream py-section">
        <div className="mx-auto max-w-content px-6 grid sm:grid-cols-2 gap-6">
          <div className="bg-sand rounded p-7">
            <h3 className="font-heading font-semibold text-ink-green mb-3">Call us</h3>
            {phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s+/g, "")}`} className="block text-ink-green/75 hover:text-leaf transition-colors">
                {p}
              </a>
            ))}
          </div>
          <div className="bg-sand rounded p-7">
            <h3 className="font-heading font-semibold text-ink-green mb-3">Email us</h3>
            {emails.map((e) => (
              <a key={e} href={`mailto:${e}`} className="block text-ink-green/75 hover:text-leaf transition-colors">
                {e}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
