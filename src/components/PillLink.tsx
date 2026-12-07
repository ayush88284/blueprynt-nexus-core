import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const variants = {
  /** White pill: primary action on dark sections. */
  primary: "bg-[#f5f3ee] text-[#0b0c0f] hover:bg-white",
  /** Ink pill: primary action on light sections. */
  dark: "bg-[#0b0c0f] text-[#f5f3ee] hover:bg-black",
  /** Brand blue pill: the one loud button on a page. */
  brand: "bg-primary text-white hover:bg-[hsl(221_100%_55%)]",
  /** Outline pill: secondary action on any section. */
  ghost: "border border-foreground/20 text-foreground hover:border-foreground/50",
};

const PillLink = ({
  to,
  children,
  variant = "primary",
  className,
}: {
  to: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) => (
  <Link
    to={to}
    className={cn(
      "group inline-flex h-12 items-center gap-2.5 rounded-full px-6 text-[15px] font-medium transition-colors duration-300",
      variants[variant],
      className,
    )}
  >
    {children}
    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
  </Link>
);

export default PillLink;
