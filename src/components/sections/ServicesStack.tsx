import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading, Stagger, StaggerItem } from "@/components/motion/primitives";
import { services } from "@/data/site";
import { cn } from "@/lib/utils";

/** Four service pillars as painterly cards. */
const ServicesStack = () => (
  <section className="theme-light pb-28 md:pb-36">
    <div className="container mx-auto px-6">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading title="Start with the growth *you* *need.*" description="Pick one pillar or plug into all four. Each one compounds the others." />
        <Link to="/services" className="group inline-flex items-center gap-2 text-[15px] text-muted-foreground hover:text-foreground">
          How the pillars work together <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <Stagger className="mt-14 grid gap-4 md:grid-cols-2">
        {services.map((s) => (
          <StaggerItem key={s.id}>
            <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 26 }}>
              <Link
                to={`/services#${s.id}`}
                className={cn("paint group flex min-h-[440px] flex-col overflow-hidden rounded-[1.25rem] p-8 md:min-h-[480px] md:p-10", s.paint)}
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                    {s.index} · {s.tagline}
                  </span>
                  <s.icon className="h-5 w-5 text-white/60" strokeWidth={1.5} />
                </div>
                <div className="mt-auto">
                  <h3 className="font-display text-4xl font-light tracking-[-0.035em] md:text-5xl">{s.title}</h3>
                  <p className="mt-4 max-w-md leading-relaxed text-white/75">{s.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {s.capabilities.slice(0, 3).map((c) => (
                      <span key={c} className="rounded-full border border-white/25 px-3 py-1 text-[13px] text-white/85">
                        {c}
                      </span>
                    ))}
                  </div>
                  <span className="mt-7 inline-flex items-center gap-2 text-[15px] font-medium">
                    Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  </section>
);

export default ServicesStack;
