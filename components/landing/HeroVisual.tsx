"use client";

import { motion } from "framer-motion";
import { Activity, BarChart3, LineChart, Sparkles } from "lucide-react";

export function HeroVisual() {
  return (
    <div className="pointer-events-none relative mx-auto hidden aspect-[5/4] w-full max-w-md lg:block">
      <motion.div
        initial={{ opacity: 0, y: 20, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute inset-0"
      >
        <div className="absolute -left-6 -top-6 h-40 w-40 rounded-full bg-accent/30 blur-3xl" />
        <div className="absolute -bottom-8 -right-4 h-56 w-56 rounded-full bg-fuchsia-400/20 blur-3xl" />

        <div className="relative flex h-full w-full flex-col gap-3 rounded-[28px] border border-border bg-card/90 p-5 shadow-2xl backdrop-blur">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
              <Sparkles className="h-3 w-3 text-accent" />
              BSC ERP
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <MiniCard label="Revenue" value="₾ 2.4M" trend="+12.4%" Icon={LineChart} tint="text-emerald-500" />
            <MiniCard label="Orders" value="1,284" trend="+6.2%" Icon={Activity} tint="text-sky-500" />
            <MiniCard label="Margin" value="32%" trend="+1.1%" Icon={BarChart3} tint="text-violet-500" />
          </div>

          <div className="flex min-h-[120px] flex-1 flex-col gap-2 rounded-2xl border border-border bg-background/60 p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                Cash flow
              </span>
              <span className="text-[10px] font-semibold text-emerald-500">
                On track
              </span>
            </div>
            <Sparkline />
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-border bg-background/60 px-3 py-2 text-xs">
            <span className="text-muted">Next close</span>
            <span className="font-semibold text-foreground">3 days</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30, rotate: 4 }}
        animate={{ opacity: 1, y: 0, rotate: 6 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="absolute -bottom-6 -left-8 w-48 rounded-2xl border border-border bg-card/95 p-4 shadow-xl backdrop-blur"
      >
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
            <Activity className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
              Go-live
            </p>
            <p className="text-sm font-bold text-foreground">ERP launched</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -20, rotate: -8 }}
        animate={{ opacity: 1, y: 0, rotate: -4 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="absolute -right-6 -top-4 w-44 rounded-2xl border border-border bg-card/95 p-4 shadow-xl backdrop-blur"
      >
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/15 text-accent">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
              Partners
            </p>
            <p className="text-sm font-bold text-foreground">Exact · MS D365</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function MiniCard({
  label,
  value,
  trend,
  Icon,
  tint,
}: {
  label: string;
  value: string;
  trend: string;
  Icon: typeof Activity;
  tint: string;
}) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl border border-border bg-background/60 p-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted">
          {label}
        </span>
        <Icon className={`h-3.5 w-3.5 ${tint}`} />
      </div>
      <span className="text-sm font-bold text-foreground">{value}</span>
      <span className="text-[10px] font-semibold text-emerald-500">
        {trend}
      </span>
    </div>
  );
}

function Sparkline() {
  const d =
    "M 0 36 C 10 28, 20 34, 30 24 S 50 8, 60 14 S 80 28, 90 18 S 110 4, 120 10 L 120 52 L 0 52 Z";
  const line =
    "M 0 36 C 10 28, 20 34, 30 24 S 50 8, 60 14 S 80 28, 90 18 S 110 4, 120 10";
  return (
    <svg viewBox="0 0 120 52" className="mt-1 h-full w-full">
      <defs>
        <linearGradient id="sparkFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.35" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={d} className="fill-[url(#sparkFill)] text-accent" />
      <path
        d={line}
        className="stroke-accent"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
