"use client";

type Props = {
  className?: string;
};

export function GradientBlur({ className = "" }: Props) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="absolute -left-1/4 top-0 h-[520px] w-[520px] rounded-full bg-purple-500/20 blur-[120px] dark:bg-purple-500/10" />
      <div className="absolute -right-1/4 top-1/4 h-[480px] w-[480px] rounded-full bg-teal-400/15 blur-[110px] dark:bg-teal-400/10" />
      <div className="absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-accent/10 blur-[100px]" />
    </div>
  );
}
