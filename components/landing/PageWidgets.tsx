"use client";

import { useContent } from "@/components/providers/content-provider";
import { RichBlock } from "@/components/editor/RichBlock";
import { Card } from "@/components/ui/Card";
import { motion } from "framer-motion";

function calloutStyles(variant: "info" | "warning" | "success") {
  if (variant === "warning") {
    return "border-amber-500/40 bg-amber-500/5 border-l-amber-500";
  }
  if (variant === "success") {
    return "border-emerald-500/40 bg-emerald-500/5 border-l-emerald-500";
  }
  return "border-sky-500/40 bg-sky-500/5 border-l-sky-500";
}

export function PageWidgets() {
  const { content, editable, setPageWidget } = useContent();
  const widgets = content.pageWidgets;

  if (widgets.length === 0 && !editable) {
    return null;
  }

  return (
    <section
      id="widgets"
      className="scroll-mt-24 border-b border-border/60 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        {widgets.length === 0 && editable ? (
          <p className="text-center text-sm text-muted">
            No custom blocks yet — add Rich text, Callout, or Spacer from the
            structure panel.
          </p>
        ) : null}
        {widgets.map((w, idx) => (
          <motion.div
            key={w.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.04 }}
          >
            {w.type === "spacer" ? (
              <div
                className={
                  editable
                    ? "relative flex min-h-[48px] items-center justify-center rounded-xl border border-dashed border-border/60"
                    : undefined
                }
                style={{ height: w.height }}
                aria-hidden={!editable}
              >
                {editable ? (
                  <label className="flex items-center gap-2 text-xs text-muted">
                    Height (px)
                    <input
                      type="number"
                      min={16}
                      max={400}
                      value={w.height}
                      onChange={(e) => {
                        const h = Math.min(
                          400,
                          Math.max(16, Number(e.target.value) || 16),
                        );
                        setPageWidget(w.id, { ...w, height: h });
                      }}
                      className="w-20 rounded-lg border border-border bg-background px-2 py-1 text-foreground"
                    />
                  </label>
                ) : null}
              </div>
            ) : null}

            {w.type === "callout" ? (
              <Card
                className={`border-l-4 ${calloutStyles(w.variant)}`}
                highlight
              >
                <RichBlock
                  source={{ type: "widget", id: w.id, field: "body" }}
                  minHeight={120}
                />
                {editable ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(["info", "warning", "success"] as const).map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() =>
                          setPageWidget(w.id, { ...w, variant: v })
                        }
                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                          w.variant === v
                            ? "bg-foreground text-background"
                            : "border border-border text-muted hover:bg-accent-soft"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                ) : null}
              </Card>
            ) : null}

            {w.type === "richtext" ? (
              <Card>
                <div className="mb-4 text-xl font-bold text-foreground">
                  <RichBlock
                    source={{
                      type: "widget",
                      id: w.id,
                      field: "title",
                    }}
                    minHeight={72}
                  />
                </div>
                <RichBlock
                  source={{ type: "widget", id: w.id, field: "body" }}
                  minHeight={160}
                />
              </Card>
            ) : null}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
