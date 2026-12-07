import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageHero from "@/components/sections/PageHero";
import ClientMarquee from "@/components/sections/ClientMarquee";
import CTASection from "@/components/sections/CTASection";
import { CaseStudyCard, StatsBand } from "@/components/sections/Results";
import { SectionHeading } from "@/components/motion/primitives";
import VideoCard, { VideoLightbox } from "@/components/VideoCard";
import { caseStudies, videos, type Video } from "@/data/site";
import { cn } from "@/lib/utils";

const FilterTabs = ({ options, value, onChange, id, light = false }: { options: string[]; value: string; onChange: (v: string) => void; id: string; light?: boolean }) => (
  <div className={cn("flex max-w-full gap-1 overflow-x-auto rounded-full border p-1.5 [scrollbar-width:none]", light ? "border-border bg-card" : "border-white/10 bg-white/[0.03]")}>
    {options.map((o) => (
      <button
        key={o}
        onClick={() => onChange(o)}
        className={cn(
          "relative shrink-0 rounded-full px-4 py-2 text-sm transition-colors",
          value === o ? "text-foreground" : "text-muted-foreground hover:text-foreground",
        )}
      >
        {value === o && (
          <motion.span
            layoutId={`tab-${id}`}
            className={cn("absolute inset-0 rounded-full", light ? "bg-background shadow-[0_1px_2px_rgba(0,0,0,0.08),0_4px_16px_rgba(0,0,0,0.06)]" : "bg-white/10")}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
          />
        )}
        <span className="relative">{o}</span>
      </button>
    ))}
  </div>
);

const Work = () => {
  const [open, setOpen] = useState<Video | null>(null);
  const [videoFilter, setVideoFilter] = useState("All");
  const [caseFilter, setCaseFilter] = useState("All");

  const videoNiches = useMemo(() => ["All", ...new Set(videos.map((v) => v.niche.split(" · ")[0]))], []);
  const caseCategories = useMemo(() => ["All", ...new Set(caseStudies.map((c) => c.category))], []);

  const shownVideos = videos.filter((v) => videoFilter === "All" || v.niche.startsWith(videoFilter));
  const shownCases = caseStudies.filter((c) => caseFilter === "All" || c.category === caseFilter);

  return (
    <main>
      <PageHero
        eyebrow="Selected work"
        title="Proof, *not* *promises.*"
        description="Campaign results our partners took to their boards, and the AI films behind the brands we build for."
      />

      {/* Case studies */}
      <section className="theme-light py-20 md:py-28">
        <div className="container mx-auto px-6">
          <StatsBand light />
          <div className="mt-20 flex flex-col items-start gap-10">
            <SectionHeading eyebrow="Case studies" title="Campaigns that *moved* *the* *numbers.*" />
            <FilterTabs id="case" light options={caseCategories} value={caseFilter} onChange={setCaseFilter} />
          </div>
          <motion.div layout className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {shownCases.map((c, i) => (
                <motion.div
                  key={c.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, delay: i * 0.04 }}
                >
                  <CaseStudyCard study={c} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Video work */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-start gap-10">
            <SectionHeading eyebrow="AI video studio" title="Films made in the *BLUEPRYNT* *studio.*" />
            <FilterTabs id="video" options={videoNiches} value={videoFilter} onChange={setVideoFilter} />
          </div>
          <motion.div layout className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {shownVideos.map((v) => (
                <motion.div
                  key={v.slug}
                  layout
                  className={v.orientation === "landscape" ? "col-span-2" : undefined}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                >
                  <VideoCard video={v} onOpen={setOpen} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <ClientMarquee label="Brands we've built for" />
      <div className="theme-light pt-24">
        <CTASection title="Your brand, *next.*" />
      </div>
      <VideoLightbox video={open} onClose={() => setOpen(null)} />
    </main>
  );
};

export default Work;
