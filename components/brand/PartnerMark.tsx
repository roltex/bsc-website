"use client";

import { BarChart3, Boxes, Layers, Sparkles } from "lucide-react";

type PartnerKey = "exact" | "microsoft" | "dynamics" | "m365";

function keyFromName(name: string): PartnerKey {
  const n = name.toLowerCase();
  if (n.includes("exact")) return "exact";
  if (n.includes("dynamics")) return "dynamics";
  if (n.includes("microsoft 365") || n.includes("m365")) return "m365";
  return "microsoft";
}

const config: Record<
  PartnerKey,
  {
    short: string;
    Icon: typeof BarChart3;
    from: string;
    to: string;
    accent: string;
  }
> = {
  exact: {
    short: "EX",
    Icon: BarChart3,
    from: "from-red-500/20",
    to: "to-orange-500/10",
    accent: "text-red-500",
  },
  microsoft: {
    short: "MS",
    Icon: Layers,
    from: "from-sky-500/20",
    to: "to-indigo-500/10",
    accent: "text-sky-500",
  },
  dynamics: {
    short: "D365",
    Icon: Boxes,
    from: "from-violet-500/20",
    to: "to-fuchsia-500/10",
    accent: "text-violet-500",
  },
  m365: {
    short: "M365",
    Icon: Sparkles,
    from: "from-emerald-500/20",
    to: "to-teal-500/10",
    accent: "text-emerald-500",
  },
};

export function PartnerMark({
  name,
  size = "md",
}: {
  name: string;
  size?: "sm" | "md" | "lg";
}) {
  const key = keyFromName(name);
  const { Icon, from, to, accent } = config[key];
  const dims =
    size === "sm"
      ? "h-10 w-10"
      : size === "lg"
        ? "h-16 w-16"
        : "h-12 w-12";

  return (
    <span
      aria-hidden
      className={`inline-flex ${dims} shrink-0 items-center justify-center rounded-2xl border border-border bg-gradient-to-br ${from} ${to} shadow-sm`}
    >
      <Icon className={`h-1/2 w-1/2 ${accent}`} />
    </span>
  );
}

export function PartnerBadge({
  name,
  tagline,
}: {
  name: string;
  tagline?: string;
}) {
  return (
    <div className="group flex items-center gap-3 rounded-2xl border border-border bg-card/70 px-4 py-3 transition-colors hover:border-accent/40">
      <PartnerMark name={name} />
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-foreground">{name}</p>
        {tagline ? (
          <p className="truncate text-xs text-muted">{tagline}</p>
        ) : null}
      </div>
    </div>
  );
}
