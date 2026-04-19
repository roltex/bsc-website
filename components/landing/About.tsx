"use client";

import { useContent } from "@/components/providers/content-provider";
import { RichBlock } from "@/components/editor/RichBlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounter } from "./StatCounter";
import { motion } from "framer-motion";
import { Building2, CheckCircle2, Globe2 } from "lucide-react";

export function About() {
  const { content, displayLocale } = useContent();

  return (
    <section
      id="about"
      className="scroll-mt-24 border-b border-border/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          label={content.about.label[displayLocale]}
          title={content.about.heading[displayLocale]}
        />

        <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col gap-5 text-pretty text-lg leading-relaxed text-muted">
            {content.about.paragraphs.map((_, i) => (
              <div key={i}>
                <RichBlock
                  source={{ type: "path", path: `about.paragraphs.${i}` }}
                />
              </div>
            ))}
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card/80 via-card/60 to-background p-6 backdrop-blur"
          >
            <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative flex flex-col gap-4">
              <AboutRow
                icon={<Building2 className="h-5 w-5" />}
                title="2003"
                sub={
                  displayLocale === "ka"
                    ? "დაარსების წელი"
                    : displayLocale === "ru"
                      ? "Год основания"
                      : "Founded"
                }
              />
              <AboutRow
                icon={<CheckCircle2 className="h-5 w-5" />}
                title="Exact · Microsoft"
                sub={
                  displayLocale === "ka"
                    ? "ოფიციალური პარტნიორობა"
                    : displayLocale === "ru"
                      ? "Официальные партнёрства"
                      : "Official partnerships"
                }
              />
              <AboutRow
                icon={<Globe2 className="h-5 w-5" />}
                title="Tbilisi, GE"
                sub={
                  displayLocale === "ka"
                    ? "საქართველოს ბაზრისთვის"
                    : displayLocale === "ru"
                      ? "Для рынка Грузии"
                      : "Built for the Georgian market"
                }
              />
            </div>
          </motion.aside>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {content.about.stats.map((_, i) => (
            <StatCounter
              key={i}
              valuePath={`about.stats.${i}.value`}
              labelPath={`about.stats.${i}.label`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutRow({
  icon,
  title,
  sub,
}: {
  icon: React.ReactNode;
  title: string;
  sub: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-border bg-background/60 px-4 py-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-bold text-foreground">{title}</p>
        <p className="truncate text-xs text-muted">{sub}</p>
      </div>
    </div>
  );
}
