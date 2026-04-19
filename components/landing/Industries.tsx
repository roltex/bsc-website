"use client";

import { useContent } from "@/components/providers/content-provider";
import { EditableText } from "@/components/editor/EditableText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IndustryIcon } from "@/components/brand/IndustryIcon";
import { motion } from "framer-motion";

export function Industries() {
  const { content, displayLocale } = useContent();
  const items = content.industries.items;

  return (
    <section id="industries" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          label={content.nav.industries[displayLocale]}
          title={content.industries.heading[displayLocale]}
          subtitle={content.industries.subheading[displayLocale]}
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="group flex items-center gap-3 rounded-2xl border border-border bg-card/70 px-4 py-3 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent-soft"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
                <IndustryIcon index={i} />
              </span>
              <span className="min-w-0 flex-1 truncate">
                <EditableText path={`industries.items.${i}`} as="span" />
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
