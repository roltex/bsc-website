"use client";

import { useContent, type AppLocale } from "@/components/providers/content-provider";
import { useRouter } from "@/i18n/navigation";
import type { PageWidget } from "@/lib/content-schema";
import {
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  AlignVerticalSpaceAround,
  Check,
  Copy,
  FileText,
  GripVertical,
  LayoutList,
  LogOut,
  MessageSquareWarning,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from "lucide-react";

const locales: { id: AppLocale; label: string }[] = [
  { id: "ka", label: "KA" },
  { id: "en", label: "EN" },
  { id: "ru", label: "RU" },
];

function SortableWidgetRow({
  w,
  idx,
  onRemove,
  onDuplicate,
}: {
  w: PageWidget;
  idx: number;
  onRemove: () => void;
  onDuplicate: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: w.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const label =
    w.type === "richtext"
      ? `Rich text ${idx + 1}`
      : w.type === "callout"
        ? `Callout ${idx + 1}`
        : `Spacer ${idx + 1}`;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-2 rounded-xl border border-border bg-background/60 px-2 py-2 text-sm"
    >
      <button
        type="button"
        className="cursor-grab touch-none text-muted hover:text-foreground active:cursor-grabbing"
        {...attributes}
        {...listeners}
        aria-label="Drag to reorder"
      >
        <GripVertical className="h-4 w-4" />
      </button>
      <span className="min-w-0 flex-1 truncate font-medium text-foreground">
        {label}
      </span>
      <button
        type="button"
        onClick={onDuplicate}
        className="rounded-lg p-1.5 text-muted hover:bg-accent-soft hover:text-foreground"
        title="Duplicate"
      >
        <Copy className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={onRemove}
        className="rounded-lg p-1.5 text-muted hover:bg-red-500/15 hover:text-red-600"
        title="Remove"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}

function ArrayRow({
  label,
  onDuplicate,
  onRemove,
  canRemove,
}: {
  label: string;
  onDuplicate: () => void;
  onRemove: () => void;
  canRemove: boolean;
}) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-background/40 px-2 py-1.5 text-xs">
      <span className="min-w-0 flex-1 truncate text-foreground">{label}</span>
      <button
        type="button"
        onClick={onDuplicate}
        className="rounded p-1 text-muted hover:bg-accent-soft"
        title="Duplicate"
      >
        <Copy className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={onRemove}
        disabled={!canRemove}
        className="rounded p-1 text-muted hover:bg-red-500/15 hover:text-red-600 disabled:opacity-30"
        title="Remove"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

export function AdminStructurePanel() {
  const router = useRouter();
  const {
    content,
    dirty,
    saving,
    saveError,
    editLocale,
    setEditLocale,
    reset,
    save,
    arrayDuplicate,
    arrayRemove,
    addPageWidget,
    removePageWidget,
    duplicatePageWidget,
    reorderPageWidgets,
    addOfferItem,
    addSolutionItem,
    addIndustryPill,
    addAboutParagraph,
    addStat,
  } = useContent();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
    router.push("/admin/login");
  }

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function onDragEnd(e: DragEndEvent) {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const oldIndex = content.pageWidgets.findIndex((w) => w.id === active.id);
    const newIndex = content.pageWidgets.findIndex((w) => w.id === over.id);
    if (oldIndex < 0 || newIndex < 0) return;
    reorderPageWidgets(oldIndex, newIndex);
  }

  const widgetIds = content.pageWidgets.map((w) => w.id);

  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <div className="rounded-2xl border border-border bg-background/60 p-3">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          {dirty ? (
            <span className="flex items-center gap-1 text-xs font-medium text-accent">
              <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-accent" />
              Unsaved changes
            </span>
          ) : (
            <span className="flex items-center gap-1 text-xs text-muted">
              <Check className="h-3.5 w-3.5" />
              Saved
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => reset()}
            disabled={!dirty || saving}
            className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-border px-3 py-2 text-xs font-semibold hover:bg-accent-soft disabled:opacity-40 sm:flex-none"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Discard
          </button>
          <button
            type="button"
            onClick={() => void save()}
            disabled={!dirty || saving}
            className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-foreground px-3 py-2 text-xs font-semibold text-background hover:opacity-90 disabled:opacity-40 dark:bg-accent dark:text-foreground sm:flex-none"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Saving…" : "Save"}
          </button>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="inline-flex items-center justify-center gap-1 rounded-full border border-border px-3 py-2 text-xs font-semibold text-muted hover:text-foreground"
          >
            <LogOut className="h-3.5 w-3.5" />
            Log out
          </button>
        </div>
        {saveError ? (
          <p className="mt-2 text-xs text-red-500">{saveError}</p>
        ) : null}
      </div>

      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted">
          Edit language
        </h2>
        <div className="mt-2 flex flex-wrap gap-1 rounded-full border border-border p-0.5">
          {locales.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setEditLocale(id)}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                editLocale === id
                  ? "bg-foreground text-background dark:bg-accent dark:text-foreground"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted">
          Page widgets
        </h2>
        <p className="mt-1 text-xs text-muted">
          Drag to reorder. Shown after the hero on the live page.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => addPageWidget("richtext")}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold hover:bg-accent-soft"
          >
            <FileText className="h-3.5 w-3.5" />
            Rich text
          </button>
          <button
            type="button"
            onClick={() => addPageWidget("callout")}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold hover:bg-accent-soft"
          >
            <MessageSquareWarning className="h-3.5 w-3.5" />
            Callout
          </button>
          <button
            type="button"
            onClick={() => addPageWidget("spacer")}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold hover:bg-accent-soft"
          >
            <AlignVerticalSpaceAround className="h-3.5 w-3.5" />
            Spacer
          </button>
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={onDragEnd}
        >
          <SortableContext items={widgetIds} strategy={verticalListSortingStrategy}>
            <div className="mt-3 flex max-h-48 flex-col gap-2 overflow-y-auto pr-1">
              {content.pageWidgets.map((w, idx) => (
                <SortableWidgetRow
                  key={w.id}
                  w={w}
                  idx={idx}
                  onRemove={() => removePageWidget(w.id)}
                  onDuplicate={() => duplicatePageWidget(w.id)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>

      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted">
          Sections & blocks
        </h2>
        <div className="mt-2 space-y-3 text-xs">
          <div>
            <div className="mb-1 flex items-center justify-between font-semibold text-foreground">
              <span>Services (bento)</span>
              <button
                type="button"
                onClick={addOfferItem}
                className="inline-flex items-center gap-0.5 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold uppercase text-accent"
              >
                <Plus className="h-3 w-3" />
                Add
              </button>
            </div>
            <div className="flex max-h-32 flex-col gap-1 overflow-y-auto">
              {content.offer.items.map((_, i) => (
                <ArrayRow
                  key={i}
                  label={`Card ${i + 1}`}
                  onDuplicate={() => arrayDuplicate("offer.items", i)}
                  onRemove={() => arrayRemove("offer.items", i)}
                  canRemove={content.offer.items.length > 1}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between font-semibold text-foreground">
              <span>Solutions</span>
              <button
                type="button"
                onClick={addSolutionItem}
                className="inline-flex items-center gap-0.5 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold uppercase text-accent"
              >
                <Plus className="h-3 w-3" />
                Add
              </button>
            </div>
            <div className="flex max-h-32 flex-col gap-1 overflow-y-auto">
              {content.solutions.items.map((_, i) => (
                <ArrayRow
                  key={i}
                  label={`Solution ${i + 1}`}
                  onDuplicate={() => arrayDuplicate("solutions.items", i)}
                  onRemove={() => arrayRemove("solutions.items", i)}
                  canRemove={content.solutions.items.length > 1}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between font-semibold text-foreground">
              <span>Industry tags</span>
              <button
                type="button"
                onClick={addIndustryPill}
                className="inline-flex items-center gap-0.5 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold uppercase text-accent"
              >
                <Plus className="h-3 w-3" />
                Add
              </button>
            </div>
            <div className="flex max-h-28 flex-col gap-1 overflow-y-auto">
              {content.industries.items.map((_, i) => (
                <ArrayRow
                  key={i}
                  label={`Tag ${i + 1}`}
                  onDuplicate={() => arrayDuplicate("industries.items", i)}
                  onRemove={() => arrayRemove("industries.items", i)}
                  canRemove={content.industries.items.length > 1}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between font-semibold text-foreground">
              <span>About paragraphs</span>
              <button
                type="button"
                onClick={addAboutParagraph}
                className="inline-flex items-center gap-0.5 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold uppercase text-accent"
              >
                <Plus className="h-3 w-3" />
                Add
              </button>
            </div>
            <div className="flex flex-col gap-1">
              {content.about.paragraphs.map((_, i) => (
                <ArrayRow
                  key={i}
                  label={`Paragraph ${i + 1}`}
                  onDuplicate={() => arrayDuplicate("about.paragraphs", i)}
                  onRemove={() => arrayRemove("about.paragraphs", i)}
                  canRemove={content.about.paragraphs.length > 1}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between font-semibold text-foreground">
              <span>Stats</span>
              <button
                type="button"
                onClick={addStat}
                className="inline-flex items-center gap-0.5 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold uppercase text-accent"
              >
                <Plus className="h-3 w-3" />
                Add
              </button>
            </div>
            <div className="flex flex-col gap-1">
              {content.about.stats.map((_, i) => (
                <ArrayRow
                  key={i}
                  label={`Stat ${i + 1}`}
                  onDuplicate={() => arrayDuplicate("about.stats", i)}
                  onRemove={() => arrayRemove("about.stats", i)}
                  canRemove={content.about.stats.length > 1}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto border-t border-border pt-3 text-[11px] text-muted">
        <p className="flex items-center gap-1">
          <LayoutList className="h-3.5 w-3.5" />
          Tip: use the rich toolbar on the page for bold, lists, links, and
          headings.
        </p>
      </div>
    </div>
  );
}
