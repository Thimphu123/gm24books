import type { ReactNode } from "react";

type GlassPanelProps = {
  children: ReactNode;
  className?: string;
};

export function GlassPanel({ children, className = "" }: GlassPanelProps) {
  return (
    <div
      className={`rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 backdrop-blur-md ${className}`}
    >
      {children}
    </div>
  );
}
