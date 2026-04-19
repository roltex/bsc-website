"use client";

import { EditableText } from "@/components/editor/EditableText";
import { RichBlock } from "@/components/editor/RichBlock";
import { GradientBlur } from "@/components/ui/GradientBlur";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { HeroVisual } from "./HeroVisual";

function ScrollCta({
  path,
  targetId,
  variant,
  icon,
}: {
  path: string;
  targetId: string;
  variant: "primary" | "secondary";
  icon?: "arrow" | "spark";
}) {
  const scroll = () =>
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });

  const base =
    "group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all hover:opacity-95 active:scale-[0.98]";
  const styles =
    variant === "primary"
      ? "bg-foreground text-background shadow-lg shadow-black/10 dark:bg-accent dark:text-foreground dark:shadow-accent/20"
      : "border border-border bg-card text-foreground hover:border-accent/50 hover:bg-accent-soft";

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={scroll}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          scroll();
        }
      }}
      className={`${base} ${styles}`}
    >
      <EditableText path={path} />
      {icon === "arrow" ? (
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      ) : icon === "spark" ? (
        <Sparkles className="h-4 w-4" />
      ) : null}
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/60 pt-28 pb-20 sm:pt-32 sm:pb-28"
    >
      <GradientBlur />
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-[1] mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <EditableText path="hero.badge" />
          </p>
          <h1 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            <span className="text-gradient">
              <EditableText path="hero.title" as="span" />
            </span>
          </h1>
          <div className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted sm:text-xl">
            <RichBlock source={{ type: "path", path: "hero.subtitle" }} />
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <MagneticButton>
              <ScrollCta
                path="hero.ctaPrimary"
                targetId="contact"
                variant="primary"
                icon="arrow"
              />
            </MagneticButton>
            <ScrollCta
              path="hero.ctaSecondary"
              targetId="services"
              variant="secondary"
            />
          </div>
        </motion.div>

        <HeroVisual />
      </div>
    </section>
  );
}
