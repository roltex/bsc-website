"use client";

import { useContent } from "@/components/providers/content-provider";
import { EditableText } from "@/components/editor/EditableText";
import { RichBlock } from "@/components/editor/RichBlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { PartnerMark } from "@/components/brand/PartnerMark";
import { motion } from "framer-motion";

export function Solutions() {
  const { content, displayLocale } = useContent();
  const items = content.solutions.items;

  return (
    <section
      id="solutions"
      className="scroll-mt-24 border-y border-border/60 bg-card/30 py-20 backdrop-blur-sm dark:bg-card/10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          label={content.nav.solutions[displayLocale]}
          title={content.solutions.heading[displayLocale]}
          subtitle={content.solutions.subheading[displayLocale]}
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {items.map((item, i) => {
            const title =
              item.title[displayLocale] || item.title.en || item.title.ka;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <Card className="flex h-full flex-col">
                  <div className="flex items-start gap-4">
                    <PartnerMark name={title} size="lg" />
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xl font-bold text-foreground">
                        <EditableText
                          path={`solutions.items.${i}.title`}
                          as="span"
                        />
                      </h3>
                      <div className="mt-3 text-pretty text-sm leading-relaxed text-muted">
                        <RichBlock
                          source={{
                            type: "path",
                            path: `solutions.items.${i}.description`,
                          }}
                          minHeight={100}
                        />
                      </div>
                    </div>
                  </div>
                  {item.bullets && item.bullets.length > 0 ? (
                    <ul className="mt-5 flex flex-wrap gap-2 border-t border-border/60 pt-4">
                      {item.bullets.map((_, j) => (
                        <li
                          key={j}
                          className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-foreground"
                        >
                          <EditableText
                            path={`solutions.items.${i}.bullets.${j}`}
                            as="span"
                          />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
