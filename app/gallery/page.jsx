import ToranDivider from "@/components/ui/ToranDivider";
import BridgeEdge from "@/components/ui/BridgeEdge";
import MotifCluster from "@/components/ui/MotifCluster";
import Reveal from "@/components/ui/Reveal";
import GalleryGrid from "@/components/ui/GalleryGrid";

export const metadata = {
  title: "Gallery — Pranav Foundation",
  description: "Photos from Pranav Foundation's work across health, education, environment and culture.",
};

const PHOTOS = Array.from({ length: 14 }, (_, i) => `/homepage/photos/gallery/gallery-${i + 1}.webp`);

export default function GalleryPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink-green pt-40 pb-20 md:pt-48 md:pb-24">
        <MotifCluster corner="top-right" tone="#F6CE40" />
        <div className="relative z-10 mx-auto max-w-content px-6">
          <Reveal as="span" className="block font-heading text-sm font-semibold uppercase tracking-wide text-leaf">
            Gallery
          </Reveal>
          <Reveal as="h1" index={1} className="mt-4 max-w-3xl font-heading font-semibold text-4xl leading-[1.05] text-cream md:text-6xl">
            Moments from the field.
          </Reveal>
          <Reveal as="p" index={2} className="mt-5 max-w-xl text-lg text-cream/75 font-heading leading-relaxed">
            Click any photo to view it larger.
          </Reveal>
        </div>
        <BridgeEdge fill="#FBF8F2" />
      </section>

      <section className="bg-cream py-section">
        <div className="mx-auto max-w-content px-6">
          <GalleryGrid photos={PHOTOS} />
        </div>
      </section>

      <ToranDivider />
    </>
  );
}
