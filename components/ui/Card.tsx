import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  highlight?: boolean;
};

export function Card({ children, className = "", highlight }: Props) {
  return (
    <div
      className={`rounded-3xl border border-border bg-card/80 p-6 backdrop-blur-sm transition-colors dark:bg-card/60 ${
        highlight ? "ring-1 ring-accent/30" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
