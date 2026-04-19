import type { SiteContent } from "@/lib/content-schema";
import { sanitizeLocaleBlock } from "@/lib/sanitize-html";

function sanitizeWidget(w: SiteContent["pageWidgets"][number]) {
  if (w.type === "richtext") {
    return {
      ...w,
      title: w.title ? sanitizeLocaleBlock(w.title) : undefined,
      body: sanitizeLocaleBlock(w.body),
    } as SiteContent["pageWidgets"][number];
  }
  if (w.type === "callout") {
    return {
      ...w,
      body: sanitizeLocaleBlock(w.body),
    };
  }
  return w;
}

/** Sanitize all HTML-bearing fields before save / display. */
export function sanitizeSiteContent(content: SiteContent): SiteContent {
  return {
    ...content,
    about: {
      ...content.about,
      paragraphs: content.about.paragraphs.map(sanitizeLocaleBlock),
    },
    pageWidgets: content.pageWidgets.map(sanitizeWidget),
  };
}
