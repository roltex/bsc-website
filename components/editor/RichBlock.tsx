"use client";

import { useContent } from "@/components/providers/content-provider";
import type { RichTextSource } from "@/components/editor/rich-text-source";
import { RichTextField } from "./RichTextField";
import { SafeHtml } from "./SafeHtml";

type Props = {
  source: RichTextSource;
  className?: string;
  minHeight?: number;
};

/** Rich HTML in JSON; TipTap in admin, sanitized HTML on the public site. */
export function RichBlock({ source, className = "", minHeight }: Props) {
  const {
    editable,
    displayLocale,
    getBlock,
    textForWidgetField,
    editLocale,
    editorNonce,
  } = useContent();

  const html =
    source.type === "path"
      ? (getBlock(source.path)?.[displayLocale] ?? "")
      : textForWidgetField(source.id, source.field);

  const key =
    source.type === "path"
      ? `${source.path}-${editLocale}-${editorNonce}`
      : `w-${source.id}-${source.field}-${editLocale}-${editorNonce}`;

  if (editable) {
    return (
      <RichTextField
        key={key}
        source={source}
        className={className}
        minHeight={minHeight}
      />
    );
  }

  return <SafeHtml html={html} className={className} />;
}
