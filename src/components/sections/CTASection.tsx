import { SplitText } from "@/components/motion/primitives";
import PillLink from "@/components/PillLink";

const CTASection = ({ title = "Let's draft *yours.*" }: { title?: string }) => (
  <section className="theme-light pb-24 pt-4 md:pb-32">
    <div className="container mx-auto px-6">
      <div className="paint paint-dusk relative overflow-hidden rounded-[1.5rem] px-8 py-20 md:px-16 md:py-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/65">Every great structure starts with a plan</p>
        <h2 className="mt-6 max-w-4xl font-display text-[3rem] font-light leading-[0.98] tracking-[-0.045em] md:text-[6rem]">
          <SplitText text={title} />
        </h2>
        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lg leading-relaxed text-white/75">
            Tell us where you want to be in 90 days. A strategist comes back within 24 hours with a BLUEPRYNT to get there.
          </p>
          <div className="flex flex-wrap gap-3">
            <PillLink to="/brand-enquiry">Start your BLUEPRYNT</PillLink>
            <PillLink to="/contact" variant="ghost" className="border-white/30 text-white hover:border-white/60">
              Talk to us
            </PillLink>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default CTASection;
