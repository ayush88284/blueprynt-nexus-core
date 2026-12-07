import type { ReactNode } from "react";
import PageHero from "@/components/sections/PageHero";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Long-form legal document with a sticky table of contents. */
const LegalPage = ({ eyebrow, title, updated, intro, sections }: { eyebrow: string; title: string; updated: string; intro: ReactNode; sections: LegalSection[] }) => (
  <main>
    <PageHero eyebrow={eyebrow} title={title} description={`Last updated ${updated}`} />
    <section className="theme-light py-20 md:py-28">
      <div className="container mx-auto grid gap-14 px-6 lg:grid-cols-[260px_1fr]">
        <nav className="hidden lg:sticky lg:top-32 lg:block lg:self-start" aria-label="Sections">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">On this page</p>
          <ol className="mt-5 space-y-2.5 text-[15px]">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-muted-foreground transition-colors hover:text-foreground">
                  {i + 1}. {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="max-w-3xl text-[17px] leading-[1.75] text-foreground/80 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 [&_li]:mt-2 [&_p]:mt-4 [&_strong]:font-medium [&_strong]:text-foreground [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
          <div className="text-lg">{intro}</div>
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="mt-12 scroll-mt-32 border-t border-border pt-10">
              <h2 className="font-display text-3xl font-light tracking-[-0.03em] text-foreground">
                {i + 1}. {s.title}
              </h2>
              {s.body}
            </section>
          ))}
        </article>
      </div>
    </section>
  </main>
);

export default LegalPage;
