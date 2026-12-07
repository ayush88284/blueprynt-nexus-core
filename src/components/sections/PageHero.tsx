import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE, SplitText } from "@/components/motion/primitives";
import { cn } from "@/lib/utils";

/** Hero used at the top of every inner page. Wrap a word in *asterisks* to mute it. */
const PageHero = ({
  eyebrow,
  title,
  description,
  children,
  paint = "paint-ink",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  paint?: string;
}) => (
  <section className={cn("paint relative overflow-hidden pb-20 pt-44 text-[#f5f3ee] md:pb-28 md:pt-52", paint)}>
    <div className="container relative z-10 mx-auto px-6">
      <motion.p
        className="mb-8 font-mono text-[11px] uppercase tracking-[0.2em] text-white/55"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        {eyebrow}
      </motion.p>
      <h1 className="max-w-5xl font-display text-[clamp(2.9rem,7vw,6.5rem)] font-light leading-[0.96] tracking-[-0.05em]">
        <SplitText text={title} immediate delay={0.1} />
      </h1>
      {description && (
        <motion.p
          className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
        >
          {description}
        </motion.p>
      )}
      {children && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.7, ease: EASE }}>
          {children}
        </motion.div>
      )}
    </div>
  </section>
);

export default PageHero;
