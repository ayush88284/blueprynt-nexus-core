import { SectionHeading, Stagger, StaggerItem } from "@/components/motion/primitives";
import { StatsBand } from "@/components/sections/Results";
import { process } from "@/data/site";

const tags = [["Brand & data audit", "Competitor teardown"], ["Channel plan", "Targets we sign up to"], ["Videos · Creators · Ads", "Automations live"], ["Daily optimisation", "Weekly reporting"]];

/** How we work: four steps as dark cards, with the headline numbers underneath. */
const Process = () => (
  <section className="relative bg-[#0b0c0f] py-28 text-[#f5f3ee] md:py-36">
    <div className="container mx-auto px-6">
      <SectionHeading
        eyebrow="How we work"
        title="From brief to breakthrough *in* *four* *moves.*"
        description="No black boxes. You see the plan, the work and the numbers at every step."
      />
      <Stagger className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {process.map((p, i) => (
          <StaggerItem key={p.step} className="h-full">
            <div className="flex h-full flex-col rounded-[1.25rem] border border-white/10 bg-white/[0.02] p-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">Step {p.step}</span>
              <h3 className="mt-6 font-display text-3xl font-light tracking-[-0.03em]">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-white/60">{p.desc}</p>
              <div className="mt-auto flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {tags[i].map((t) => (
                  <span key={t} className="rounded-md border border-white/10 px-2.5 py-1 font-mono text-[11px] text-white/70">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
      <div className="mt-20">
        <StatsBand />
      </div>
    </div>
  </section>
);

export default Process;
