import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import { StatsBand } from "@/components/sections/Results";
import { Reveal, SectionHeading, Stagger, StaggerItem } from "@/components/motion/primitives";
import { team } from "@/data/site";
import { cn } from "@/lib/utils";

const milestones = [
  { year: "2021", title: "Foundation", description: "BLUEPRYNT founded with a vision to revolutionise digital marketing architecture." },
  { year: "2022", title: "First major win", description: "Achieved 300% ROAS for our first enterprise client, setting industry benchmarks." },
  { year: "2023", title: "AI integration", description: "Launched proprietary AI agents, automating campaign optimisation at scale." },
  { year: "2024", title: "Global expansion", description: "Expanded operations across 15+ countries, serving 500+ global brands." },
];

const values = [
  { title: "Precision engineering", description: "Every campaign is built with architectural precision, ensuring no detail is overlooked.", paint: "paint-navy" },
  { title: "Innovation first", description: "We don't follow trends; we create them using cutting-edge technology and creative thinking.", paint: "paint-plum" },
  { title: "Client partnership", description: "Your success is our BLUEPRYNT. We work as an extension of your team, not just a vendor.", paint: "paint-forest" },
];

const About = () => (
  <main>
    <PageHero
      eyebrow="About BLUEPRYNT"
      title="The architects *behind* *the* *growth.*"
      description="Strategists, creators and engineers who believe marketing should be designed like a building: deliberate, measurable and made to last."
    />

    <section className="theme-light py-20 md:py-28">
      <div className="container mx-auto px-6">
        <StatsBand light />
      </div>
    </section>

    {/* Values */}
    <section className="theme-light pb-24 md:pb-32">
      <div className="container mx-auto px-6">
        <SectionHeading eyebrow="What we stand for" title="Three principles. *Zero* *shortcuts.*" />
        <Stagger className="mt-14 grid gap-4 md:grid-cols-3">
          {values.map((v, i) => (
            <StaggerItem key={v.title}>
              <div className={cn("paint flex min-h-[320px] flex-col rounded-[1.25rem] p-8", v.paint)}>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/55">0{i + 1}</span>
                <div className="mt-auto">
                  <h3 className="font-display text-3xl font-light tracking-[-0.03em]">{v.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/70">{v.description}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>

    {/* Team */}
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionHeading eyebrow="Leadership" title="Meet *the* *team.*" description="The people drafting every BLUEPRYNT." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08}>
              <motion.article whileHover="hover" className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-card">
                  <motion.img
                    src={m.image}
                    alt={m.name}
                    className="h-full w-full object-cover grayscale transition-[filter] duration-700 group-hover:grayscale-0"
                    variants={{ hover: { scale: 1.04 } }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <a
                    href={m.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${m.name} on LinkedIn`}
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition-colors hover:bg-white hover:text-black"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">{m.role}</p>
                    <h3 className="mt-2 font-display text-3xl font-light tracking-[-0.03em]">{m.name}</h3>
                  </div>
                </div>
                <p className="mt-5 leading-relaxed text-muted-foreground">{m.bio}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* Journey */}
    <section className="theme-light py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionHeading eyebrow="Our journey" title="Built *floor* *by* *floor.*" />
        <div className="mt-14 grid border-t border-border md:grid-cols-4">
          {milestones.map((m, i) => (
            <Reveal key={m.year} delay={0.1 + i * 0.1} className={cn("py-8 md:pr-8", i > 0 && "md:border-l md:border-border md:pl-8")}>
              <p className="font-display text-6xl font-light tracking-[-0.05em]">{m.year}</p>
              <h3 className="mt-4 font-display text-xl font-normal">{m.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{m.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <CTASection title="Build *with* *us.*" />
  </main>
);

export default About;
