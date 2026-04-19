"use client";

import type { ReactNode } from "react";
import { useRef, useState } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
};

export function MagneticButton({ children, className = "", onClick }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMove(e: React.MouseEvent<HTMLButtonElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    setPos({ x: x * 0.12, y: y * 0.12 });
  }

  function handleLeave() {
    setPos({ x: 0, y: 0 });
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      className={`transition-transform duration-150 ease-out ${className}`}
    >
      {children}
    </button>
  );
}
