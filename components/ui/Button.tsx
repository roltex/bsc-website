"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

const variants: Record<Variant, string> = {
  primary:
    "bg-foreground text-background hover:bg-foreground/90 dark:bg-accent dark:text-foreground dark:hover:bg-accent/90",
  secondary:
    "border border-border bg-card text-foreground hover:border-accent/50 hover:bg-accent-soft",
  ghost: "text-foreground hover:bg-accent-soft",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  ...rest
}: Props) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all active:scale-[0.98] ${variants[variant]} ${className}`}
      type="button"
      {...rest}
    >
      {children}
    </button>
  );
}
