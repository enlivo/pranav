import copy from "@/content/homepage/copy.json";
import MotifCluster from "@/components/ui/MotifCluster";
import { MotifByName } from "@/components/ui/Motifs";
import Reveal from "@/components/ui/Reveal";

export default function DonateBlock() {
  const { title, body, cta } = copy.donate;

  return (
    <section id="donate" className="relative overflow-hidden bg-pale-green py-section">
      <MotifCluster corner="top-left" tone="#00521A" />
      <div className="relative z-10 mx-auto max-w-content px-6">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 items-center">
          <div>
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-cream">
              <MotifByName name="heart" className="h-7 w-7 text-orange" />
            </div>
            <Reveal as="h2" className="font-heading font-semibold text-h2 text-ink-green max-w-xl">
              {title}
            </Reveal>
            <p className="mt-5 max-w-lg text-lg text-ink-green/75 font-heading leading-relaxed">
              {body}
            </p>
          </div>
          <a
            href="/donate"
            className="btn-fill inline-flex items-center justify-center gap-2 rounded bg-deep-green px-10 py-5 font-heading text-lg font-semibold text-cream whitespace-nowrap"
            style={{ "--btn-fill-bg": "#1D2E23", "--btn-fill-fg": "#FBF8F2" }}
          >
            {cta}
            <span className="btn-arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
