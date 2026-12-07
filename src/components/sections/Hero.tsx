import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EASE, SplitText } from "@/components/motion/primitives";
import PillLink from "@/components/PillLink";
import { stats, videos } from "@/data/site";

/** Muted looping clip used as hero texture. */
const WallClip = ({ slug }: { slug: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    ref.current?.play().catch(() => {});
  }, []);
  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-[#14161d]">
      <video
        ref={ref}
        className="h-full w-full object-cover"
        src={`/videos/${slug}.mp4`}
        poster={`/videos/${slug}.jpg`}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
      />
    </div>
  );
};

const portrait = videos.filter((v) => v.orientation !== "landscape").map((v) => v.slug);
const column = (offset: number) => [0, 1, 2, 3].map((i) => portrait[(i + offset) % portrait.length]);

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const wallY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const headline = stats.find((s) => s.label === "Total impressions");

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#0b0c0f] pb-16 pt-40 text-[#f5f3ee] md:pb-24">
      {/* Video wall */}
      <motion.div style={{ y: wallY }} className="pointer-events-none absolute inset-y-[-10%] right-[-8%] w-[115%] md:w-[70%]" aria-hidden>
        <div className="grid h-full grid-cols-3 gap-4 opacity-25 md:gap-5 md:opacity-45">
          {[0, 2, 4].map((offset, c) => (
            <motion.div
              key={c}
              className="flex flex-col gap-4 md:gap-5"
              initial={{ y: c % 2 ? "-6%" : "-26%" }}
              animate={{ y: c % 2 ? "-26%" : "-6%" }}
              transition={{ duration: 28, repeat: Infinity, repeatType: "mirror", ease: "linear" }}
            >
              {column(offset).map((slug, i) => (
                <WallClip key={`${slug}-${i}`} slug={slug} />
              ))}
            </motion.div>
          ))}
        </div>
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b0c0f] via-[#0b0c0f]/85 to-[#0b0c0f]/20" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0c0f] via-transparent to-[#0b0c0f]/60" />

      <motion.div style={{ y: textY, opacity: fade }} className="container relative z-10 mx-auto px-6">
        <motion.p
          className="mb-8 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          AI video · Creators · Performance · Automation
        </motion.p>
        <h1 className="max-w-[16ch] font-display text-[clamp(3.25rem,8.4vw,8.5rem)] font-light leading-[0.94] tracking-[-0.05em]">
          <SplitText text="Marketing, engineered *for* *the* *AI* *era.*" immediate delay={0.1} />
        </h1>
        <motion.div
          className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
        >
          <div>
            <p className="max-w-xl text-lg leading-relaxed text-white/70 md:text-xl">
              BLUEPRYNT makes AI video, runs creator and performance campaigns, and automates the work in between, for
              brands that want to grow faster than their category.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PillLink to="/brand-enquiry">Start your BLUEPRYNT</PillLink>
              <PillLink to="/work" variant="ghost" className="border-white/20 text-white hover:border-white/50">
                See the work
              </PillLink>
            </div>
          </div>
          {headline && (
            <div className="border-l border-white/15 pl-6">
              <p className="font-display text-6xl font-light tracking-[-0.04em] md:text-7xl">
                {headline.value}
                {headline.suffix}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">{headline.label} delivered</p>
            </div>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
