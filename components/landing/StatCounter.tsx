"use client";

import { useContent } from "@/components/providers/content-provider";
import { EditableString } from "@/components/editor/EditableString";
import { EditableText } from "@/components/editor/EditableText";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function parseStat(display: string) {
  const match = display.match(/^(\d+)/);
  return {
    target: match ? parseInt(match[1], 10) : 0,
    suffix: display.replace(/^\d+/, ""),
  };
}

export function StatCounter({
  valuePath,
  labelPath,
}: {
  valuePath: string;
  labelPath: string;
}) {
  const { editable, getString } = useContent();
  const raw = getString(valuePath) ?? "0";
  const { target, suffix } = parseStat(raw);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (editable) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1100;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, editable]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-3xl border border-border bg-card/60 p-6 text-center backdrop-blur-sm"
    >
      <div className="font-mono text-4xl font-bold tabular-nums text-foreground">
        {editable ? (
          <EditableString
            path={valuePath}
            className="text-center font-mono text-4xl"
          />
        ) : (
          <>
            {n}
            {suffix}
          </>
        )}
      </div>
      <p className="mt-2 text-sm font-medium text-muted">
        <EditableText path={labelPath} as="span" />
      </p>
    </motion.div>
  );
}
