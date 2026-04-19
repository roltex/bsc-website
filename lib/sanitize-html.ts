import DOMPurify from "isomorphic-dompurify";
import type { LocaleBlock } from "@/lib/content-schema";

const CONFIG = {
  ALLOWED_TAGS: [
    "p",
    "br",
    "strong",
    "b",
    "em",
    "i",
    "u",
    "s",
    "a",
    "ul",
    "ol",
    "li",
    "blockquote",
    "h1",
    "h2",
    "h3",
    "h4",
    "code",
    "pre",
    "span",
  ],
  ALLOWED_ATTR: ["href", "target", "rel", "class"],
};

export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(html ?? "", CONFIG);
}

export function sanitizeLocaleBlock(block: LocaleBlock): LocaleBlock {
  return {
    ka: sanitizeHtml(block.ka),
    en: sanitizeHtml(block.en),
    ru: sanitizeHtml(block.ru),
  };
}
