import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const fieldClass =
  "w-full rounded-xl border border-border bg-input px-4 py-3.5 text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-foreground/40";

export const Field = ({ label, error, children }: { label: string; error?: string; children: ReactNode }) => (
  <label className="block">
    <span className="mb-2 block text-sm text-foreground/75">{label}</span>
    {children}
    {error && <span className="mt-1.5 block text-sm text-red-600">{error}</span>}
  </label>
);

/** Toggle pill for single or multi-select options; exposes its state to screen readers. */
export const Chip = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={cn(
      "rounded-full border px-4 py-2 text-sm transition-colors",
      active ? "border-foreground bg-foreground text-background" : "border-border text-foreground/75 hover:border-foreground/40",
    )}
  >
    {children}
  </button>
);
