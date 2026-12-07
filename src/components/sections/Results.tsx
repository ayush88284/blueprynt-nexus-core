import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ClientLogo from "@/components/ClientLogo";
import { CountUp, SectionHeading, Stagger, StaggerItem } from "@/components/motion/primitives";
import { caseStudies, stats, type CaseStudy } from "@/data/site";
import { cn } from "@/lib/utils";

/** Splits "₹45M" / "+340%" / "4.8x" into prefix, number and suffix so it can count up. */
const parseMetric = (raw: string) => {
  const m = raw.match(/^([^\d]*)([\d.]+)(.*)$/);
  if (!m) return null;
  return { prefix: m[1], value: parseFloat(m[2]), decimals: m[2].split(".")[1]?.length ?? 0, suffix: m[3] };
};

export const Metric = ({ value, className }: { value: string; className?: string }) => {
  const p = parseMetric(value);
  return p ? <CountUp {...p} className={className} /> : <span className={className}>{value}</span>;
};

/** Full case-study card with all four metrics (Work page). */
export const CaseStudyCard = ({ study }: { study: CaseStudy; featured?: boolean }) => (
  <motion.article
    whileHover={{ y: -4 }}
    transition={{ type: "spring", stiffness: 300, damping: 26 }}
    className={cn("paint flex h-full flex-col overflow-hidden rounded-[1.25rem] p-7 md:p-8", study.paint)}
  >
    <div className="flex items-start justify-between gap-4">
      <ClientLogo slug={study.clientSlug} name={study.client} className="text-xl font-normal text-white md:text-2xl" />
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">{study.category}</span>
    </div>
    <Metric value={study.metrics[0].value} className="mt-10 block font-display text-7xl font-light tracking-[-0.05em] md:text-8xl" />
    <p className="mt-2 text-lg text-white/85">{study.metrics[0].label}</p>
    <p className="mt-4 text-[15px] leading-relaxed text-white/65">{study.description}</p>
    <div className="mt-auto grid grid-cols-3 gap-4 border-t border-white/15 pt-5">
      {study.metrics.slice(1).map((m) => (
        <div key={m.label}>
          <Metric value={m.value} className="block font-display text-2xl font-light" />
          <span className="mt-1 block text-xs text-white/55">{m.label}</span>
        </div>
      ))}
    </div>
  </motion.article>
);

/** Large thin numerals on dark. */
export const StatsBand = ({ light = false }: { light?: boolean }) => (
  <div className={cn("grid grid-cols-2 border-t lg:grid-cols-4", light ? "border-border" : "border-white/10")}>
    {stats.map((s, i) => (
      <div key={s.label} className={cn("py-8 pr-6 md:py-10", i > 0 && "lg:border-l lg:pl-8", light ? "border-border" : "border-white/10")}>
        <CountUp
          value={s.value}
          decimals={s.decimals}
          suffix={s.suffix}
          className="block font-display text-6xl font-light tracking-[-0.05em] md:text-7xl"
        />
        <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{s.label}</span>
      </div>
    ))}
  </div>
);

const BentoCard = ({ study, big = false }: { study: CaseStudy; big?: boolean }) => (
  <Link
    to="/work"
    className={cn("paint group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] p-7 md:p-9", study.paint, big ? "min-h-[560px]" : "min-h-[340px]")}
  >
    <ArrowUpRight className="absolute right-6 top-6 h-5 w-5 text-white/70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    <div className="mt-auto">
      <Metric
        value={study.metrics[0].value}
        className={cn("block font-display font-light tracking-[-0.05em]", big ? "text-[7rem] leading-none md:text-[10rem]" : "text-6xl md:text-7xl")}
      />
      <p className={cn("mt-3 text-white/90", big ? "text-2xl" : "text-lg")}>{study.metrics[0].label}</p>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-white/60">{study.description}</p>
      <p className="mt-5 text-xl font-medium">{study.client}</p>
    </div>
  </Link>
);

const Results = () => {
  const [hero, ...rest] = caseStudies;
  return (
    <section className="theme-light py-28 md:py-36">
      <div className="container mx-auto px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Customer stories" title="Results our partners *took* *to* *the* *board.*" />
          <Link to="/work" className="group inline-flex items-center gap-2 text-[15px] text-muted-foreground hover:text-foreground">
            All case studies <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <Stagger className="mt-14 grid gap-4 lg:grid-cols-[1.45fr_1fr_1fr]">
          <StaggerItem className="lg:row-span-2">
            <BentoCard study={hero} big />
          </StaggerItem>
          {rest.slice(0, 3).map((c) => (
            <StaggerItem key={c.id}>
              <BentoCard study={c} />
            </StaggerItem>
          ))}
          <StaggerItem>
            <Link to="/brand-enquiry" className="paint paint-indigo group flex h-full min-h-[340px] flex-col rounded-[1.25rem] p-7 md:p-9">
              <ArrowUpRight className="ml-auto h-5 w-5 text-white/70" />
              <div className="mt-auto">
                <p className="font-display text-6xl font-light tracking-[-0.05em] md:text-7xl">You next</p>
                <p className="mt-3 text-lg text-white/90">Your brand, your numbers.</p>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  Tell us the goal. We'll come back within 24 hours with a plan to hit it.
                </p>
                <p className="mt-5 inline-flex items-center gap-2 text-xl font-medium">
                  Start your BLUEPRYNT <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </p>
              </div>
            </Link>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
};

export default Results;
