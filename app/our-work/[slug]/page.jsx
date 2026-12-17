import { notFound } from "next/navigation";
import ourWork from "@/content/our-work.json";
import posts from "@/content/posts.json";
import ArchFrame from "@/components/ui/ArchFrame";
import Reveal from "@/components/ui/Reveal";

export function generateStaticParams() {
  return ourWork.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const w = ourWork.find((item) => item.slug === slug);
  if (!w) return {};
  return { title: `${w.title} — Our Work — Pranav Foundation`, description: w.dek };
}

const ACCENT = {
  health: { hex: "#F47E28", fg: "#FBF8F2", topic: "Health" },
  "dialysis-centres": { hex: "#F47E28", fg: "#FBF8F2", topic: "Health" },
  education: { hex: "#F6CE40", fg: "#1D2E23", topic: "Education" },
  "smart-shala": { hex: "#F6CE40", fg: "#1D2E23", topic: "Education" },
  environment: { hex: "#4BAE44", fg: "#FBF8F2", topic: "Environment" },
  "disaster-relief": { hex: "#4BAE44", fg: "#FBF8F2", topic: "Disaster Relief" },
  culture: { hex: "#00521A", fg: "#FBF8F2", topic: "Culture" },
  "suraksha-plus": { hex: "#00521A", fg: "#FBF8F2", topic: "Health" },
};

function formatDate(d) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
}

export default async function OurWorkDetailPage({ params }) {
  const { slug } = await params;
  const w = ourWork.find((item) => item.slug === slug);
  if (!w) notFound();

  const accent = ACCENT[slug] || ACCENT.health;
  const [intro, ...rest] = w.body;
  const related = posts.filter((p) => p.topic === accent.topic).slice(0, 3);

  return (
    <>
      {/* Photo hero */}
      <section className="relative overflow-hidden bg-ink-green pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={w.photo} alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-ink-green/70" />
        </div>
        <div className="relative z-10 mx-auto max-w-content px-6">
          <Reveal
            as="span"
            className="block font-heading text-sm font-semibold uppercase tracking-wide"
            style={{ color: accent.hex }}
          >
            Our work
          </Reveal>
          <Reveal
            as="h1"
            index={1}
            className="mt-4 max-w-3xl font-heading font-semibold text-4xl leading-[1.05] text-cream md:text-6xl"
          >
            {w.title}
          </Reveal>
          <Reveal as="p" index={2} className="mt-6 max-w-xl text-lg text-cream/75">
            {w.dek}
          </Reveal>
        </div>
      </section>

      {/* Large intro */}
      <section className="bg-cream py-section">
        <div className="mx-auto max-w-content px-6">
          <Reveal
            as="p"
            className="max-w-3xl font-accent text-2xl md:text-3xl leading-snug text-ink-green"
          >
            {intro}
          </Reveal>
        </div>
      </section>

      {/* Alternating photo + text */}
      <section className="bg-cream pb-section">
        <div className="mx-auto max-w-content px-6 grid md:grid-cols-[0.8fr_1.2fr] gap-12 md:gap-16 items-center">
          <Reveal type="mask" className="mx-auto w-full max-w-sm md:max-w-none">
            <ArchFrame src={w.photo} alt={`${w.title} — Pranav Foundation`} ratio="4 / 5" tone={accent.hex} />
          </Reveal>
          <Reveal index={1} className="space-y-5 text-lg text-ink-green/80 leading-relaxed">
            {rest.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>
        </div>

        {w.highlights ? (
          <Reveal className="mx-auto mt-14 max-w-content px-6">
            <h3 className="font-heading font-semibold text-xl text-ink-green mb-5">At a glance</h3>
            <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-3">
              {w.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-ink-green/75">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: accent.hex }}
                  />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}

        {w.locations ? (
          <Reveal className="mx-auto mt-10 max-w-content px-6">
            <h3 className="font-heading font-semibold text-xl text-ink-green mb-4">Locations</h3>
            <ul className="flex flex-wrap gap-2">
              {w.locations.map((l) => (
                <li
                  key={l}
                  className="rounded-full border border-ink-green/15 px-4 py-1.5 text-sm text-ink-green/70"
                >
                  {l}
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}

        <div className="mx-auto max-w-content px-6 mt-14">
          <a
            href="/our-work"
            className="inline-flex items-center gap-1 font-heading text-sm font-semibold text-ink-green transition-colors hover:text-leaf"
          >
            ← All programmes
          </a>
        </div>
      </section>

      {/* Related stories */}
      {related.length ? (
        <section className="bg-sand py-section">
          <div className="mx-auto max-w-content px-6">
            <Reveal as="h2" className="font-heading font-semibold text-h2 text-ink-green mb-10">
              Related stories
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {related.map((p, i) => (
                <Reveal
                  key={p.slug}
                  as="a"
                  href={`/stories/${p.slug}`}
                  index={i}
                  className="card-hover group flex flex-col"
                >
                  <div className="card-img-zoom aspect-[4/3] overflow-hidden rounded bg-cream">
                    {p.images[0] ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={p.images[0]}
                        alt={p.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-ink-green/30 text-sm">
                        No photo
                      </div>
                    )}
                  </div>
                  <span className="mt-4 font-heading text-xs font-semibold uppercase tracking-wide text-leaf">
                    {p.topic}
                  </span>
                  <h3 className="card-title-underline inline mt-1 font-heading font-semibold text-lg text-ink-green leading-snug">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-green/50">{formatDate(p.date)}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Donate band */}
      <section className="relative overflow-hidden bg-ink-green py-section">
        <div className="relative z-10 mx-auto max-w-content px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <Reveal as="h2" className="font-heading font-semibold text-h2 text-cream">
              Help fund {w.title.toLowerCase()}.
            </Reveal>
            <Reveal as="p" index={1} className="mt-3 max-w-xl text-cream/70">
              Every donation goes toward an active programme — real projects, not overheads.
            </Reveal>
          </div>
          <Reveal index={2}>
            <a
              href="/donate"
              className="btn-fill inline-flex w-fit items-center gap-2 rounded px-7 py-3 font-heading font-semibold text-cream"
              style={{ "--btn-fill-bg": accent.hex, "--btn-fill-fg": accent.fg }}
            >
              Donate now
              <span className="btn-arrow">→</span>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
