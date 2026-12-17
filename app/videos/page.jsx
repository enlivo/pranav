import videos from "@/content/videos.json";
import ToranDivider from "@/components/ui/ToranDivider";
import BridgeEdge from "@/components/ui/BridgeEdge";
import MotifCluster from "@/components/ui/MotifCluster";
import Reveal from "@/components/ui/Reveal";
import VideoBrowser from "@/components/ui/VideoBrowser";

export const metadata = {
  title: "Videos — Pranav Foundation",
  description: "Every Pranav Foundation video, filterable by topic — from dialysis centres to cultural events.",
};

const GROUP_ORDER = [
  "Bridge & Disaster Relief",
  "Health",
  "Education",
  "Environment",
  "Culture & Events",
  "People & Leaders",
  "General",
];

export default function VideosPage() {
  const groups = GROUP_ORDER.filter((g) => videos.some((v) => v.group === g));

  return (
    <>
      <section className="relative overflow-hidden bg-ink-green pt-40 pb-20 md:pt-48 md:pb-24">
        <MotifCluster corner="top-right" tone="#4BAE44" />
        <div className="relative z-10 mx-auto max-w-content px-6">
          <Reveal as="span" className="block font-heading text-sm font-semibold uppercase tracking-wide text-leaf">
            Videos
          </Reveal>
          <Reveal as="h1" index={1} className="mt-4 max-w-3xl font-heading font-semibold text-4xl leading-[1.05] text-cream md:text-6xl">
            All our videos, by topic.
          </Reveal>
          <Reveal as="p" index={2} className="mt-5 max-w-xl text-lg text-cream/75 font-heading leading-relaxed">
            {videos.length} videos from our YouTube channel — filter by topic, then click one
            to watch.
          </Reveal>
        </div>
        <BridgeEdge fill="#FBF8F2" />
      </section>

      <section className="bg-cream py-section">
        <div className="mx-auto max-w-content px-6">
          <VideoBrowser videos={videos} groups={groups} />
        </div>
      </section>

      <ToranDivider />
    </>
  );
}
