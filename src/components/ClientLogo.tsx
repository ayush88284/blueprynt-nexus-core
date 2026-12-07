import { cn } from "@/lib/utils";

// Any file in src/assets/logos named after a client slug is used automatically.
const files = import.meta.glob("@/assets/logos/*.{svg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const logos = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split("/").pop()!.replace(/\.\w+$/, ""), url]),
);

const ClientLogo = ({ slug, name, className }: { slug: string; name: string; className?: string }) => {
  const src = logos[slug];
  if (src) {
    return <img src={src} alt={name} className={cn("h-8 w-auto object-contain md:h-10", className)} loading="lazy" />;
  }
  return (
    <span className={cn("whitespace-nowrap font-display text-2xl font-semibold tracking-tight md:text-3xl", className)}>
      {name}
    </span>
  );
};

export default ClientLogo;
