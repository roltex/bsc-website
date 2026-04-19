"use client";

import { useContent } from "@/components/providers/content-provider";
import { EditableText } from "@/components/editor/EditableText";
import { RichBlock } from "@/components/editor/RichBlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { Award, Globe2, ShieldCheck, Sparkles } from "lucide-react";

const icons = [Award, ShieldCheck, Globe2, Sparkles];

export function WhyUs() {
  const { content, displayLocale } = useContent();
  const items = content.whyUs?.items ?? [];

  if (items.length === 0) return null;

  return (
    <section
      id="why-us"
      className="scroll-mt-24 border-b border-border/60 bg-card/30 py-20 backdrop-blur-sm dark:bg-card/10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          label={content.whyUs.label[displayLocale]}
          title={content.whyUs.heading[displayLocale]}
          subtitle={content.whyUs.subheading[displayLocale]}
        />

        <div className="grid gap-5 md:grid-cols-2">
          {items.map((_, i) => {
            const Icon = icons[i] ?? Sparkles;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-3xl border border-border bg-background/70 p-6 backdrop-blur-sm"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/10 blur-2xl transition-opacity group-hover:opacity-80" />
                <div className="relative flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-transparent text-accent ring-1 ring-border">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-foreground">
                      <EditableText
                        path={`whyUs.items.${i}.title`}
                        as="span"
                      />
                    </h3>
                    <div className="mt-2 text-sm leading-relaxed text-muted">
                      <RichBlock
                        source={{
                          type: "path",
                          path: `whyUs.items.${i}.description`,
                        }}
                        minHeight={72}
                      />
                    </div>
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
