import { nanoid } from "nanoid";
import type { LocaleBlock, PageWidget, SiteContent } from "@/lib/content-schema";
import { getByPath, setByPath } from "@/lib/paths";

export function emptyBlock(): LocaleBlock {
  return { ka: "", en: "", ru: "" };
}

export function duplicateArrayItem(
  content: SiteContent,
  arrayPath: string,
  index: number,
): SiteContent {
  const arr = getByPath(content, arrayPath);
  if (!Array.isArray(arr) || index < 0 || index >= arr.length) return content;
  const copy = structuredClone(arr[index]) as Record<string, unknown>;
  if (copy && typeof copy === "object" && "id" in copy) {
    copy.id = nanoid();
  }
  const next = [...arr.slice(0, index + 1), copy, ...arr.slice(index + 1)];
  return setByPath(content as never, arrayPath, next) as SiteContent;
}

export function removeArrayItem(
  content: SiteContent,
  arrayPath: string,
  index: number,
): SiteContent {
  const arr = getByPath(content, arrayPath);
  if (!Array.isArray(arr) || index < 0 || index >= arr.length) return content;
  const next = arr.filter((_, i) => i !== index);
  return setByPath(content as never, arrayPath, next) as SiteContent;
}

export function createWidget(type: PageWidget["type"]): PageWidget {
  const id = nanoid();
  if (type === "richtext") {
    return {
      id,
      type: "richtext",
      title: emptyBlock(),
      body: emptyBlock(),
    };
  }
  if (type === "callout") {
    return { id, type: "callout", variant: "info", body: emptyBlock() };
  }
  return { id, type: "spacer", height: 64 };
}

export function addOfferItem(content: SiteContent): SiteContent {
  return {
    ...content,
    offer: {
      ...content.offer,
      items: [
        ...content.offer.items,
        { title: emptyBlock(), description: emptyBlock() },
      ],
    },
  };
}

export function addSolutionItem(content: SiteContent): SiteContent {
  return {
    ...content,
    solutions: {
      ...content.solutions,
      items: [
        ...content.solutions.items,
        { title: emptyBlock(), description: emptyBlock() },
      ],
    },
  };
}

export function addIndustryPill(content: SiteContent): SiteContent {
  return {
    ...content,
    industries: {
      ...content.industries,
      items: [...content.industries.items, emptyBlock()],
    },
  };
}

export function addAboutParagraph(content: SiteContent): SiteContent {
  return {
    ...content,
    about: {
      ...content.about,
      paragraphs: [...content.about.paragraphs, emptyBlock()],
    },
  };
}

export function addStat(content: SiteContent): SiteContent {
  return {
    ...content,
    about: {
      ...content.about,
      stats: [
        ...content.about.stats,
        { value: "0", label: emptyBlock() },
      ],
    },
  };
}
