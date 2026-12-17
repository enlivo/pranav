import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ArchFrame from "@/components/ui/ArchFrame";
import ToranDivider from "@/components/ui/ToranDivider";
import testimonials from "@/content/testimonials.json";

export const metadata = {
  title: "Testimonials — Pranav Foundation",
  description: "What leaders, partners and the people we work with say about Pranav Foundation.",
};

const TONES = ["#F47E28", "#F6CE40", "#4BAE44", "#00521A"];

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="Voices who've seen the work."
        subtitle="Real words from the leaders, partners and communities behind our programmes."
      />

      <section className="bg-cream py-section">
        <div className="mx-auto max-w-3xl px-6 space-y-16 md:space-y-20">
          {testimonials.map((t, i) => (
            <div key={t.id}>
              <Reveal
                index={i % 4}
                className="flex flex-col items-center gap-8 text-center md:flex-row md:items-center md:gap-12 md:text-left"
              >
                <ArchFrame
                  src={t.photo}
                  alt={t.name}
                  ratio="3 / 4"
                  tone={TONES[i % TONES.length]}
                  className="w-36 shrink-0 md:w-44"
                />
                <div className="min-w-0">
                  <p className="font-accent italic text-xl leading-snug text-ink-green md:text-2xl">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <p className="mt-5 font-heading font-semibold text-ink-green">{t.name}</p>
                  <p className="font-heading text-sm text-ink-green/60">{t.title}</p>
                </div>
              </Reveal>
              {i < testimonials.length - 1 && (i + 1) % 3 === 0 ? <ToranDivider className="mt-16 md:mt-20" /> : null}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
