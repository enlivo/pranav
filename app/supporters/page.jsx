import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ToranDivider from "@/components/ui/ToranDivider";
import supporters from "@/content/homepage/supporters.json";

export const metadata = {
  title: "Supporters — Pranav Foundation",
  description: "The organisations and partners who support Pranav Foundation's work.",
};

export default function SupportersPage() {
  return (
    <>
      <PageHero
        eyebrow="Supporters"
        title="Partners who make this possible."
        subtitle="Pranav Foundation's programmes run with the support of these organisations, trusts and institutions."
      />

      <ToranDivider className="bg-cream" />

      <section className="bg-cream pb-section pt-4">
        <div className="mx-auto max-w-content px-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 items-center">
          {supporters.map((s, i) => (
            <Reveal key={s.src} index={i % 8} className="card-hover flex flex-col items-center gap-3 rounded p-4 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={s.name} title={s.name} className="h-16 w-auto object-contain" />
              <p className="text-xs text-ink-green/60 font-heading">{s.name}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
