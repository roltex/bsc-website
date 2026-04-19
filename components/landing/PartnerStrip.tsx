"use client";

import { useContent } from "@/components/providers/content-provider";
import { EditableText } from "@/components/editor/EditableText";
import { PartnerMark } from "@/components/brand/PartnerMark";
import { motion } from "framer-motion";

export function PartnerStrip() {
  const { content } = useContent();
  const items = content.partners?.items ?? [];

  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="partners-label"
      className="border-b border-border/60 bg-card/30 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p
          id="partners-label"
          className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.25em] text-muted"
        >
          <EditableText path="partners.label" as="span" />
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group flex items-center gap-3 rounded-2xl border border-border bg-background/60 px-4 py-3 transition-colors hover:border-accent/40"
            >
              <PartnerMark name={item.name} />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-foreground">
                  {item.name}
                </p>
                <p className="truncate text-xs text-muted">
                  <EditableText
                    path={`partners.items.${i}.tagline`}
                    as="span"
                  />
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
