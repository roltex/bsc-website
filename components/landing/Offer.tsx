"use client";

import { useContent } from "@/components/providers/content-provider";
import { EditableText } from "@/components/editor/EditableText";
import { RichBlock } from "@/components/editor/RichBlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { motion } from "framer-motion";
import {
  Boxes,
  Cable,
  Cpu,
  Link2,
  Puzzle,
  ShieldCheck,
} from "lucide-react";

const icons = [Boxes, Cpu, ShieldCheck, Link2, Puzzle, Cable];

export function Offer() {
  const { content, displayLocale } = useContent();
  const items = content.offer.items;

  return (
    <section id="services" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          label={content.nav.services[displayLocale]}
          title={content.offer.heading[displayLocale]}
          subtitle={content.offer.subheading[displayLocale]}
        />

        <div className="grid gap-4 md:grid-cols-6 md:grid-rows-2 md:gap-5">
          {items.map((_, i) => {
            const Icon = icons[i] ?? Boxes;
            const large = i === 0 || i === 3;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={large ? "md:col-span-3" : "md:col-span-2"}
              >
                <Card
                  highlight={i === 1}
                  className="flex h-full flex-col gap-3 md:min-h-[200px]"
                >
                  <Icon className="h-8 w-8 text-accent" aria-hidden />
                  <h3 className="text-lg font-bold text-foreground">
                    <EditableText path={`offer.items.${i}.title`} as="span" />
                  </h3>
                  <div className="text-sm leading-relaxed text-muted">
                    <RichBlock
                      source={{
                        type: "path",
                        path: `offer.items.${i}.description`,
                      }}
                      minHeight={100}
                    />
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
