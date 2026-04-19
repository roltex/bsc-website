"use client";

import { useContent } from "@/components/providers/content-provider";

type Props = {
  path: string;
  className?: string;
};

export function EditableString({ path, className = "" }: Props) {
  const { editable, getString, updateStringField } = useContent();
  const v = getString(path) ?? "";

  if (!editable) {
    return <span className={className}>{v}</span>;
  }

  return (
    <input
      key={path}
      defaultValue={v}
      className={`w-full rounded-xl border border-dashed border-accent/40 bg-background/50 px-3 py-2 text-inherit outline-none focus:border-accent ${className}`}
      onBlur={(e) => updateStringField(path, e.target.value)}
    />
  );
}
