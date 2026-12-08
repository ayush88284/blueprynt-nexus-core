import ClientLogo from "@/components/ClientLogo";
import { Stagger, StaggerItem } from "@/components/motion/primitives";
import { clients } from "@/data/site";

/** Grid of client logos on grey tiles (light section). */
const ClientMarquee = ({ label = "Trusted by teams at" }: { label?: string }) => (
  <section className="theme-light border-b border-border py-14 md:py-20">
    <div className="container mx-auto px-6">
      <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
      <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {clients.map((c) => (
          <StaggerItem key={c.slug}>
            <div className="group flex aspect-[5/3] items-center justify-center rounded-xl bg-card px-3 text-center transition-colors duration-500 hover:bg-card-hover sm:px-6">
              <ClientLogo
                slug={c.slug}
                name={c.name}
                className="whitespace-normal text-lg leading-tight text-foreground/55 opacity-80 grayscale transition duration-500 group-hover:text-foreground group-hover:opacity-100 group-hover:grayscale-0 sm:text-xl md:text-2xl"
              />
            </div>
          </StaggerItem>
        ))}
        <StaggerItem>
          <div className="flex aspect-[5/3] items-center justify-center rounded-xl bg-card px-3 text-center text-muted-foreground sm:px-6">
            And many more…
          </div>
        </StaggerItem>
      </Stagger>
    </div>
  </section>
);

export default ClientMarquee;
