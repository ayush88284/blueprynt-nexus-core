import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Eyebrow } from "@/components/motion/primitives";

const TEXT =
  "Most agencies hand you a deck. We hand you a system: AI-made creative, creators your audience trusts, media that pays for itself and automations that never sleep.";

const Word = ({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) => {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
};

/** Statement paragraph whose words darken as you scroll through it. */
const Manifesto = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = TEXT.split(" ");

  return (
    <section className="theme-light py-28 md:py-40">
      <div className="container mx-auto px-6">
        <Eyebrow className="mb-10">The BLUEPRYNT way</Eyebrow>
        <div ref={ref}>
          <p className="max-w-6xl font-display text-[2rem] font-light leading-[1.12] tracking-[-0.03em] md:text-[3.5rem]">
            {words.map((w, i) => (
              <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            ))}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Manifesto;
