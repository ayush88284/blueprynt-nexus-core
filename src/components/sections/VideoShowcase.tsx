import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Eyebrow, SplitText } from "@/components/motion/primitives";
import PillLink from "@/components/PillLink";
import VideoCard, { VideoLightbox } from "@/components/VideoCard";
import { videos, type Video } from "@/data/site";

const Intro = () => (
  <div className="w-[min(420px,80vw)] shrink-0 pr-6">
    <Eyebrow className="mb-6">Studio reel</Eyebrow>
    <h2 className="font-display text-[2.6rem] font-light leading-[1.02] md:text-[4.25rem]">
      <SplitText text="Videos that stop *the* *scroll.*" />
    </h2>
    <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
      Real estate launches, fintech explainers, fashion drops and creator kits. All concepted, generated and edited in
      the BLUEPRYNT studio.
    </p>
    <div className="mt-8">
      <PillLink to="/work" variant="ghost">
        All work
      </PillLink>
    </div>
  </div>
);

/** Pinned section that scrolls the reel gallery horizontally on desktop; swipeable on mobile. */
const VideoShowcase = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Video | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-62%"]);
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="relative">
      {/* Desktop: pinned horizontal scroll */}
      <div ref={ref} className="relative hidden h-[320vh] lg:block">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">

          <motion.div style={{ x }} className="relative flex items-center gap-8 pl-[max(1.5rem,calc((100vw-1400px)/2+1.5rem))]">
            <Intro />
            {videos.map((v, i) => (
              <div key={v.slug} className={v.orientation === "landscape" ? "w-[540px] shrink-0" : "w-[300px] shrink-0"} style={{ marginTop: i % 2 ? 80 : -40 }}>
                <VideoCard video={v} onOpen={setOpen} />
              </div>
            ))}
          </motion.div>
          <div className="absolute bottom-10 left-1/2 h-px w-64 -translate-x-1/2 bg-white/10">
            <motion.div className="h-full origin-left bg-foreground/70" style={{ scaleX: progress }} />
          </div>
        </div>
      </div>

      {/* Mobile / tablet: native swipe */}
      <div className="py-24 lg:hidden">
        <div className="container mx-auto px-6">
          <Intro />
        </div>
        <div className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 [scrollbar-width:none]">
          {videos.map((v) => (
            <div key={v.slug} className={v.orientation === "landscape" ? "w-[85vw] max-w-[480px] shrink-0 snap-center" : "w-[68vw] max-w-[280px] shrink-0 snap-center"}>
              <VideoCard video={v} onOpen={setOpen} />
            </div>
          ))}
        </div>
      </div>

      <VideoLightbox video={open} onClose={() => setOpen(null)} />
    </section>
  );
};

export default VideoShowcase;
