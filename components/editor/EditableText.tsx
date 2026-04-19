"use client";

import { useContent } from "@/components/providers/content-provider";
import type { ReactNode } from "react";

type Props = {
  path: string;
  as?: "span" | "p" | "h1" | "h2" | "h3" | "div";
  className?: string;
  children?: ReactNode;
};

export function EditableText({ path, as: Tag = "span", className = "" }: Props) {
  const {
    editable,
    editLocale,
    displayLocale,
    textForBlock,
    updateBlockLocale,
  } = useContent();

  const text = textForBlock(path);
  const activeLocale = editable ? editLocale : displayLocale;

  if (!editable) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag
      key={`${path}-${activeLocale}`}
      className={`rounded-sm outline-none ring-offset-2 ring-offset-background hover:ring-1 hover:ring-dashed hover:ring-accent/50 focus-visible:ring-2 focus-visible:ring-accent ${className}`}
      contentEditable
      suppressContentEditableWarning
      data-edit-locale={activeLocale}
      onBlur={(e) => {
        const next = e.currentTarget.textContent ?? "";
        updateBlockLocale(path, next);
      }}
    >
      {text}
    </Tag>
  );
}
