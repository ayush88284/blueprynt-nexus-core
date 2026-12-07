import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import ClientLogo from "@/components/ClientLogo";
import { EASE, SplitText } from "@/components/motion/primitives";
import PillLink from "@/components/PillLink";
import { clients, industryPlaybooks } from "@/data/site";
import { cn } from "@/lib/utils";

/** Industry playbooks behind a segmented control (light section). */
const Industries = () => {
  const [active, setActive] = useState(0);
  const p = industryPlaybooks[active];

  return (
    <section className="theme-light py-28 md:py-36">
      <div className="container mx-auto px-6">
        <h2 className="mx-auto max-w-4xl text-center font-display text-[2.6rem] font-light leading-[1.02] md:text-[4.25rem]">
          <SplitText text="Growth playbooks, built *for* *your* *industry.*" />
        </h2>

        <div className="mt-12 flex justify-center">
          <div className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-border bg-card p-1.5 [scrollbar-width:none]">
            {industryPlaybooks.map((ind, i) => (
              <button
                key={ind.name}
                onClick={() => setActive(i)}
                className={cn(
                  "relative shrink-0 rounded-full px-5 py-2.5 text-[15px] transition-colors",
                  active === i ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active === i && (
                  <motion.span
                    layoutId="industry-pill"
                    className="absolute inset-0 rounded-full bg-background shadow-[0_1px_2px_rgba(0,0,0,0.08),0_4px_16px_rgba(0,0,0,0.06)]"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="relative">{ind.name}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: EASE }}
            className={cn("paint mt-8 grid overflow-hidden rounded-[1.25rem] p-8 md:grid-cols-[1.3fr_1fr] md:gap-12 md:p-14", p.paint)}
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">{p.name}</span>
              <h3 className="mt-6 font-display text-4xl font-light leading-[1.05] tracking-[-0.035em] md:text-6xl">{p.headline}</h3>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/75">{p.body}</p>
              <div className="mt-8">
                <PillLink to="/brand-enquiry">Plan my growth</PillLink>
              </div>
            </div>
            <div className="mt-10 flex flex-col justify-between gap-10 md:mt-0">
              <ul className="space-y-3">
                {p.services.map((s) => (
                  <li key={s} className="flex items-center gap-3 border-b border-white/15 pb-3 text-white/90">
                    <Check className="h-4 w-4 text-white/60" /> {s}
                  </li>
                ))}
              </ul>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">Brands we've built for</p>
                <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
                  {p.clients.map((slug) => {
                    const c = clients.find((x) => x.slug === slug)!;
                    return <ClientLogo key={slug} slug={slug} name={c.name} className="text-2xl font-normal text-white" />;
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Industries;
