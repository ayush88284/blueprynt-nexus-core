import type { ReactNode } from "react";

export const fieldClass =
  "w-full rounded-xl border border-border bg-input px-4 py-3.5 text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-foreground/40";

export const Field = ({ label, error, children }: { label: string; error?: string; children: ReactNode }) => (
  <label className="block">
    <span className="mb-2 block text-sm text-foreground/75">{label}</span>
    {children}
    {error && <span className="mt-1.5 block text-sm text-red-600">{error}</span>}
  </label>
);
