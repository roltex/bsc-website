"use client";

import { useContent } from "@/components/providers/content-provider";
import { EditableText } from "@/components/editor/EditableText";
import { RichBlock } from "@/components/editor/RichBlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { Compass, PenTool, Rocket, HeartHandshake } from "lucide-react";

const icons = [Compass, PenTool, Rocket, HeartHandshake];

export function Process() {
  const { content, displayLocale } = useContent();
  const steps = content.process?.steps ?? [];

  if (steps.length === 0) return null;

  return (
    <section
      id="process"
      className="scroll-mt-24 border-b border-border/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          label={content.process.label[displayLocale]}
          title={content.process.heading[displayLocale]}
          subtitle={content.process.subheading[displayLocale]}
        />

        <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-6 top-[42px] hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"
          />
          {steps.map((_, i) => {
            const Icon = icons[i] ?? Compass;
            const num = String(i + 1).padStart(2, "0");
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative flex flex-col gap-4 rounded-3xl border border-border bg-card/70 p-6 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-muted">
                    {num}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    <EditableText
                      path={`process.steps.${i}.title`}
                      as="span"
                    />
                  </h3>
                  <div className="mt-2 text-sm leading-relaxed text-muted">
                    <RichBlock
                      source={{
                        type: "path",
                        path: `process.steps.${i}.description`,
                      }}
                      minHeight={80}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
