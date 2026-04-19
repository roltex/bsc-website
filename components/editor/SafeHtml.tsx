"use client";

import { sanitizeHtml } from "@/lib/sanitize-html";
import { useMemo } from "react";

function basicEscape(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Plain text → single paragraph; existing HTML passed through sanitizer. */
export function toDisplayHtml(raw: string): string {
  const t = (raw ?? "").trim();
  if (!t) return "";
  if (t.startsWith("<")) return sanitizeHtml(t);
  return `<p>${basicEscape(t)}</p>`;
}

type Props = {
  html: string;
  className?: string;
};

export function SafeHtml({ html, className = "" }: Props) {
  const safe = useMemo(() => toDisplayHtml(html), [html]);
  return (
    <div
      className={`prose prose-neutral max-w-none text-muted dark:prose-invert [&_a]:text-accent [&_p]:leading-relaxed ${className}`}
      dangerouslySetInnerHTML={{ __html: safe }}
    />
  );
}
