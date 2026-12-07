import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import Process from "@/components/sections/Process";
import CTASection from "@/components/sections/CTASection";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/primitives";
import VideoCard, { VideoLightbox } from "@/components/VideoCard";
import { services, videos, type Video } from "@/data/site";
import { cn } from "@/lib/utils";

// Reels shown alongside each service.
const serviceReels: Record<string, string[]> = {
  "ai-video": ["runwal", "salaryse"],
  influencer: ["influencer", "bereal"],
  digital: ["myntra", "suraj-developers"],
};

const automationFeed = [
  "New lead captured → WhatsApp",
  "AI agent qualifies · score 87",
  "CRM deal created · owner assigned",
  "Follow-up scheduled in 2h",
  "Weekly report sent to founders",
];

const Services = () => {
  const { hash } = useLocation();
  const [open, setOpen] = useState<Video | null>(null);

  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <main>
      <PageHero
        eyebrow="Services"
        title="Everything growth needs, *engineered* *together.*"
        description="AI video, creators, performance media and automation. Pick one pillar or plug into the whole system. Every piece is built to compound."
      >
        <div className="mt-12 flex flex-wrap gap-2">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 px-4 py-2 text-sm text-white/85 transition-colors hover:border-white/50"
            >
              <s.icon className="h-4 w-4 text-white/60" strokeWidth={1.5} />
              {s.title}
            </a>
          ))}
        </div>
      </PageHero>

      <div className="theme-light">
        {services.map((s, i) => {
          const reels = (serviceReels[s.id] ?? []).map((slug) => videos.find((v) => v.slug === slug)).filter(Boolean) as Video[];
          return (
            <section key={s.id} id={s.id} className={cn("scroll-mt-24 py-20 md:py-28", i > 0 && "border-t border-border")}>
              <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
                <div className="lg:sticky lg:top-32 lg:self-start">
                  <Reveal>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      {s.index} / 0{services.length}
                    </span>
                    <h2 className="mt-5 font-display text-5xl font-light leading-[0.98] tracking-[-0.045em] md:text-7xl">{s.title}</h2>
                    <p className="mt-4 text-xl text-muted-foreground">{s.tagline}</p>
                    <p className="mt-6 max-w-lg text-lg leading-relaxed text-foreground/75">{s.description}</p>
                    <div className="mt-8 inline-flex items-baseline gap-3 border-l-2 border-primary pl-4">
                      <span className="font-display text-2xl font-light tracking-[-0.02em]">{s.outcome}</span>
                    </div>
                  </Reveal>
                </div>

                <div>
                  <Stagger className="overflow-hidden rounded-[1.25rem] border border-border bg-background">
                    {s.capabilities.map((c, j) => (
                      <StaggerItem key={c}>
                        <div className={cn("flex items-center gap-4 px-6 py-5", j > 0 && "border-t border-border")}>
                          <span className="font-mono text-[11px] text-muted-foreground">{String(j + 1).padStart(2, "0")}</span>
                          <span className="text-lg">{c}</span>
                          <Check className="ml-auto h-4 w-4 text-primary" />
                        </div>
                      </StaggerItem>
                    ))}
                  </Stagger>

                  {reels.length > 0 && (
                    <Reveal className="mt-4 grid grid-cols-2 gap-4" delay={0.1}>
                      {reels.map((v) => (
                        <VideoCard key={v.slug} video={v} onOpen={setOpen} />
                      ))}
                    </Reveal>
                  )}

                  {s.id === "automation" && (
                    <Reveal className={cn("paint mt-4 overflow-hidden rounded-[1.25rem] p-6 font-mono text-sm", s.paint)}>
                      <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-white/50">Live workflow</p>
                      {automationFeed.map((line, k) => (
                        <motion.div
                          key={line}
                          className="flex items-center gap-3 border-b border-white/10 py-3 last:border-0"
                          initial={{ opacity: 0, x: -12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + k * 0.3 }}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          <span className="text-white/85">{line}</span>
                          <span className="ml-auto text-xs text-white/45">auto</span>
                        </motion.div>
                      ))}
                    </Reveal>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <Process />
      <CTASection />
      <VideoLightbox video={open} onClose={() => setOpen(null)} />
    </main>
  );
};

export default Services;
