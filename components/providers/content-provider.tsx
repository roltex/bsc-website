"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import type { SiteContent } from "@/lib/content-schema";
import type { LocaleBlock } from "@/lib/content-schema";
import type { PageWidget } from "@/lib/content-schema";
import { sanitizeSiteContent } from "@/lib/sanitize-content";
import {
  addAboutParagraph,
  addIndustryPill,
  addOfferItem,
  addSolutionItem,
  addStat,
  createWidget,
  duplicateArrayItem,
  emptyBlock,
  removeArrayItem,
} from "@/lib/content-mutations";
import { getByPath, setByPath } from "@/lib/paths";
import { arrayMove } from "@dnd-kit/sortable";
import { nanoid } from "nanoid";

export type AppLocale = "ka" | "en" | "ru";

type ContentCtx = {
  content: SiteContent;
  editable: boolean;
  dirty: boolean;
  editLocale: AppLocale;
  setEditLocale: (l: AppLocale) => void;
  displayLocale: AppLocale;
  /** Bumps when content is reset from server/baseline so rich editors remount. */
  editorNonce: number;
  getBlock: (path: string) => LocaleBlock | undefined;
  getString: (path: string) => string | undefined;
  textForBlock: (path: string) => string;
  updateBlockLocale: (path: string, text: string) => void;
  textForWidgetField: (id: string, field: "body" | "title") => string;
  updateWidgetFieldLocale: (
    id: string,
    field: "body" | "title",
    text: string,
  ) => void;
  updateStringField: (path: string, value: string) => void;
  arrayDuplicate: (arrayPath: string, index: number) => void;
  arrayRemove: (arrayPath: string, index: number) => void;
  addOfferItem: () => void;
  addSolutionItem: () => void;
  addIndustryPill: () => void;
  addAboutParagraph: () => void;
  addStat: () => void;
  addPageWidget: (type: PageWidget["type"]) => void;
  removePageWidget: (id: string) => void;
  duplicatePageWidget: (id: string) => void;
  reorderPageWidgets: (fromIndex: number, toIndex: number) => void;
  setPageWidget: (id: string, widget: PageWidget) => void;
  reset: () => void;
  save: () => Promise<void>;
  saving: boolean;
  saveError: string | null;
};

const ContentContext = createContext<ContentCtx | null>(null);

type Props = {
  children: ReactNode;
  initialContent: SiteContent;
  editable: boolean;
  displayLocale: AppLocale;
};

export function ContentProvider({
  children,
  initialContent,
  editable,
  displayLocale,
}: Props) {
  const router = useRouter();
  const baseline = useRef<SiteContent>(initialContent);
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [dirty, setDirty] = useState(false);
  const [editLocale, setEditLocale] = useState<AppLocale>(displayLocale);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [editorNonce, setEditorNonce] = useState(0);

  const getBlock = useCallback(
    (path: string) => {
      const v = getByPath(content, path);
      if (
        v &&
        typeof v === "object" &&
        "ka" in v &&
        "en" in v &&
        "ru" in v
      ) {
        return v as LocaleBlock;
      }
      return undefined;
    },
    [content],
  );

  const getString = useCallback(
    (path: string) => {
      const v = getByPath(content, path);
      return typeof v === "string" ? v : undefined;
    },
    [content],
  );

  const textForBlock = useCallback(
    (path: string) => {
      const block = getBlock(path);
      if (!block) return "";
      const loc = editable ? editLocale : displayLocale;
      return block[loc] ?? "";
    },
    [getBlock, displayLocale, editable, editLocale],
  );

  const updateBlockLocale = useCallback(
    (path: string, text: string) => {
      const loc = editable ? editLocale : displayLocale;
      const block = getBlock(path);
      if (!block) return;
      const next = { ...block, [loc]: text };
      setContent((c) => setByPath(c as never, path, next) as SiteContent);
      setDirty(true);
      setSaveError(null);
    },
    [editable, editLocale, displayLocale, getBlock],
  );

  const textForWidgetField = useCallback(
    (id: string, field: "body" | "title") => {
      const loc = editable ? editLocale : displayLocale;
      const w = content.pageWidgets.find((x) => x.id === id);
      if (!w || w.type === "spacer") return "";
      if (w.type === "richtext" && field === "title") {
        return w.title?.[loc] ?? "";
      }
      if (
        field === "body" &&
        (w.type === "richtext" || w.type === "callout")
      ) {
        return w.body[loc] ?? "";
      }
      return "";
    },
    [content.pageWidgets, editable, editLocale, displayLocale],
  );

  const updateWidgetFieldLocale = useCallback(
    (id: string, field: "body" | "title", text: string) => {
      const loc = editable ? editLocale : displayLocale;
      setContent((c) => ({
        ...c,
        pageWidgets: c.pageWidgets.map((w) => {
          if (w.id !== id) return w;
          if (w.type === "spacer") return w;
          if (w.type === "richtext" && field === "title") {
            const title = w.title
              ? { ...w.title, [loc]: text }
              : { ...emptyBlock(), [loc]: text };
            return { ...w, title };
          }
          if (
            field === "body" &&
            (w.type === "richtext" || w.type === "callout")
          ) {
            return { ...w, body: { ...w.body, [loc]: text } };
          }
          return w;
        }),
      }));
      setDirty(true);
      setSaveError(null);
    },
    [editable, editLocale, displayLocale],
  );

  const updateStringField = useCallback((path: string, value: string) => {
    setContent((c) => setByPath(c as never, path, value) as SiteContent);
    setDirty(true);
    setSaveError(null);
  }, []);

  const reset = useCallback(() => {
    setContent(baseline.current);
    setDirty(false);
    setSaveError(null);
    setEditorNonce((n) => n + 1);
  }, []);

  const arrayDuplicate = useCallback((arrayPath: string, index: number) => {
    setContent((c) => duplicateArrayItem(c, arrayPath, index));
    setDirty(true);
    setSaveError(null);
  }, []);

  const arrayRemove = useCallback((arrayPath: string, index: number) => {
    setContent((c) => removeArrayItem(c, arrayPath, index));
    setDirty(true);
    setSaveError(null);
  }, []);

  const addOfferItemCb = useCallback(() => {
    setContent((c) => addOfferItem(c));
    setDirty(true);
    setSaveError(null);
  }, []);

  const addSolutionItemCb = useCallback(() => {
    setContent((c) => addSolutionItem(c));
    setDirty(true);
    setSaveError(null);
  }, []);

  const addIndustryPillCb = useCallback(() => {
    setContent((c) => addIndustryPill(c));
    setDirty(true);
    setSaveError(null);
  }, []);

  const addAboutParagraphCb = useCallback(() => {
    setContent((c) => addAboutParagraph(c));
    setDirty(true);
    setSaveError(null);
  }, []);

  const addStatCb = useCallback(() => {
    setContent((c) => addStat(c));
    setDirty(true);
    setSaveError(null);
  }, []);

  const addPageWidget = useCallback((type: PageWidget["type"]) => {
    setContent((c) => ({
      ...c,
      pageWidgets: [...c.pageWidgets, createWidget(type)],
    }));
    setDirty(true);
    setSaveError(null);
  }, []);

  const removePageWidget = useCallback((id: string) => {
    setContent((c) => ({
      ...c,
      pageWidgets: c.pageWidgets.filter((w) => w.id !== id),
    }));
    setDirty(true);
    setSaveError(null);
  }, []);

  const duplicatePageWidget = useCallback((id: string) => {
    setContent((c) => {
      const idx = c.pageWidgets.findIndex((w) => w.id === id);
      if (idx < 0) return c;
      const w = structuredClone(c.pageWidgets[idx]) as PageWidget;
      w.id = nanoid();
      const next = [...c.pageWidgets.slice(0, idx + 1), w, ...c.pageWidgets.slice(idx + 1)];
      return { ...c, pageWidgets: next };
    });
    setDirty(true);
    setSaveError(null);
  }, []);

  const reorderPageWidgets = useCallback((fromIndex: number, toIndex: number) => {
    setContent((c) => ({
      ...c,
      pageWidgets: arrayMove(c.pageWidgets, fromIndex, toIndex),
    }));
    setDirty(true);
    setSaveError(null);
  }, []);

  const setPageWidget = useCallback((id: string, widget: PageWidget) => {
    setContent((c) => ({
      ...c,
      pageWidgets: c.pageWidgets.map((w) => (w.id === id ? widget : w)),
    }));
    setDirty(true);
    setSaveError(null);
  }, []);

  const save = useCallback(async () => {
    setSaving(true);
    setSaveError(null);
    try {
      const payload = sanitizeSiteContent(content);
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const j = (await res.json()) as { error?: string };
        throw new Error(j.error ?? "Save failed");
      }
      setContent(payload);
      baseline.current = payload;
      setDirty(false);
      setEditorNonce((n) => n + 1);
      router.refresh();
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }, [content, router]);

  useEffect(() => {
    if (!dirty || !editable) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty, editable]);

  const value = useMemo<ContentCtx>(
    () => ({
      content,
      editable,
      dirty,
      editLocale,
      setEditLocale,
      displayLocale,
      editorNonce,
      getBlock,
      getString,
      textForBlock,
      updateBlockLocale,
      textForWidgetField,
      updateWidgetFieldLocale,
      updateStringField,
      arrayDuplicate,
      arrayRemove,
      addOfferItem: addOfferItemCb,
      addSolutionItem: addSolutionItemCb,
      addIndustryPill: addIndustryPillCb,
      addAboutParagraph: addAboutParagraphCb,
      addStat: addStatCb,
      addPageWidget,
      removePageWidget,
      duplicatePageWidget,
      reorderPageWidgets,
      setPageWidget,
      reset,
      save,
      saving,
      saveError,
    }),
    [
      content,
      editable,
      dirty,
      editLocale,
      displayLocale,
      editorNonce,
      getBlock,
      getString,
      textForBlock,
      updateBlockLocale,
      textForWidgetField,
      updateWidgetFieldLocale,
      updateStringField,
      arrayDuplicate,
      arrayRemove,
      addOfferItemCb,
      addSolutionItemCb,
      addIndustryPillCb,
      addAboutParagraphCb,
      addStatCb,
      addPageWidget,
      removePageWidget,
      duplicatePageWidget,
      reorderPageWidgets,
      setPageWidget,
      reset,
      save,
      saving,
      saveError,
    ],
  );

  return (
    <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used within ContentProvider");
  return ctx;
}
