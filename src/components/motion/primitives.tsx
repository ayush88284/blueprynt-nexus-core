import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts its children into place the first time they scroll into view. */
export const Reveal = ({
  children,
  className,
  delay = 0,
  y = 32,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "li" | "span";
}) => {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
};

const stagger: Variants = { show: { transition: { staggerChildren: 0.08 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export const Stagger = ({ children, className }: { children: ReactNode; className?: string }) => (
  <motion.div
    className={className}
    variants={stagger}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-60px" }}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className }: { children: ReactNode; className?: string }) => (
  <motion.div className={className} variants={item}>
    {children}
  </motion.div>
);

/**
 * Word-by-word masked reveal. Wrap a word in `*asterisks*` to render it in the
 * muted second tone.
 */
export const SplitText = ({
  text,
  className,
  delay = 0,
  immediate = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) => {
  const words = text.split(" ");
  const trigger = immediate
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, margin: "-60px" } };
  return (
    <motion.span
      className={cn("inline", className)}
      initial="hidden"
      {...trigger}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
      aria-label={text.replace(/\*/g, "")}
    >
      {words.map((word, i) => {
        const accent = word.startsWith("*") && word.replace(/[.,!?]$/, "").endsWith("*");
        const clean = word.replace(/\*/g, "");
        return (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top" aria-hidden>
            <motion.span
              className={cn("inline-block", accent && "opacity-40")}
              variants={{
                hidden: { y: "110%", rotate: 4 },
                show: { y: "0%", rotate: 0, transition: { duration: 1, ease: EASE } },
              }}
            >
              {clean}
            </motion.span>
            {i < words.length - 1 && " "}
          </span>
        );
      })}
    </motion.span>
  );
};

/** Counts up to `value` once visible. */
export const CountUp = ({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, { duration: 2, ease: EASE, onUpdate: setDisplay });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
};

/** Infinite horizontal marquee. Children are duplicated for a seamless loop. */
export const Marquee = ({
  children,
  duration = 40,
  reverse = false,
  className,
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
}) => (
  <div className={cn("group relative flex overflow-hidden mask-fade-x", className)}>
    <div
      className="flex w-max shrink-0 animate-marquee items-center group-hover:[animation-play-state:paused]"
      style={{ ["--marquee-duration" as string]: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}
    >
      <div className="flex shrink-0 items-center">{children}</div>
      <div className="flex shrink-0 items-center" aria-hidden>
        {children}
      </div>
    </div>
  </div>
);

/** Small monospace label used above section headings. */
export const Eyebrow = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn("inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-primary", className)}>
    <span className="h-1.5 w-1.5 bg-primary" />
    {children}
  </div>
);

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) => (
  <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
    {eyebrow && (
      <Reveal>
        <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
      </Reveal>
    )}
    <h2 className="font-display text-[2.6rem] font-light leading-[1.02] text-foreground md:text-[4.25rem]">
      <SplitText text={title} />
    </h2>
    {description && (
      <Reveal delay={0.2}>
        <p className={cn("mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground", align === "center" && "mx-auto")}>
          {description}
        </p>
      </Reveal>
    )}
  </div>
);
