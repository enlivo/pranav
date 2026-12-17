import MotifCluster from "@/components/ui/MotifCluster";
import Reveal from "@/components/ui/Reveal";

export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="relative overflow-hidden bg-ink-green pt-36 md:pt-44 pb-16 md:pb-20">
      <MotifCluster corner="top-right" tone="#4BAE44" />
      <MotifCluster corner="bottom-left" tone="#F6CE40" size={80} count={4} />
      <div className="relative z-10 mx-auto max-w-content px-6">
        {eyebrow ? (
          <Reveal
            as="span"
            className="block font-heading text-sm font-semibold uppercase tracking-wide text-leaf"
          >
            {eyebrow}
          </Reveal>
        ) : null}
        <Reveal as="h1" index={1} className="mt-3 font-heading font-semibold text-4xl md:text-6xl text-cream leading-[1.02] max-w-3xl">
          {title}
        </Reveal>
        {subtitle ? (
          <Reveal as="p" index={2} className="mt-5 max-w-2xl text-lg text-cream/75 font-heading leading-relaxed">
            {subtitle}
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
