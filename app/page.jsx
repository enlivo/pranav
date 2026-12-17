import HeroZoom from "@/components/sections/HeroZoom";
import WorkReel from "@/components/sections/WorkReel";
import BelieveReveal from "@/components/sections/BelieveReveal";
import FeatureCard from "@/components/sections/FeatureCard";
import ParallaxStatement from "@/components/sections/ParallaxStatement";
import DonateBlock from "@/components/sections/DonateBlock";
import WhatWeDo from "@/components/sections/WhatWeDo";
import Latest from "@/components/sections/Latest";
import TestimonialsSlider from "@/components/sections/TestimonialsSlider";
import VideoSection from "@/components/sections/VideoSection";
import SupporterMarquee from "@/components/sections/SupporterMarquee";

export default function HomePage() {
  return (
    <>
      <HeroZoom />
      <WorkReel />
      <BelieveReveal />
      <FeatureCard />
      <ParallaxStatement />
      <DonateBlock />
      <WhatWeDo />
      <Latest />
      <VideoSection />
      <TestimonialsSlider />
      <SupporterMarquee />
    </>
  );
}
