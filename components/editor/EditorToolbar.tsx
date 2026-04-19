"use client";

import { useContent, type AppLocale } from "@/components/providers/content-provider";
import { useRouter } from "@/i18n/navigation";
import { Check, LogOut, RotateCcw, Save } from "lucide-react";

const locales: { id: AppLocale; label: string }[] = [
  { id: "ka", label: "KA" },
  { id: "en", label: "EN" },
  { id: "ru", label: "RU" },
];

export function EditorToolbar() {
  const {
    editable,
    dirty,
    editLocale,
    setEditLocale,
    reset,
    save,
    saving,
    saveError,
  } = useContent();
  const router = useRouter();

  if (!editable) return null;

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
    router.push("/admin/login");
  }

  return (
    <div className="fixed bottom-4 left-1/2 z-[100] flex max-w-[min(100vw-2rem,520px)] -translate-x-1/2 flex-col gap-2 rounded-2xl border border-border bg-card/95 p-3 shadow-2xl backdrop-blur-md dark:bg-card/90">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs font-medium text-muted">Edit language</span>
        <div className="flex rounded-full border border-border p-0.5">
          {locales.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setEditLocale(id)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                editLocale === id
                  ? "bg-foreground text-background dark:bg-accent dark:text-foreground"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        {dirty ? (
          <span className="flex items-center gap-1 text-xs text-accent">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-accent" />
            Unsaved
          </span>
        ) : (
          <span className="flex items-center gap-1 text-xs text-muted">
            <Check className="h-3.5 w-3.5" />
            Saved
          </span>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => reset()}
          disabled={!dirty || saving}
          className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-accent-soft disabled:opacity-40"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Discard
        </button>
        <button
          type="button"
          onClick={() => void save()}
          disabled={!dirty || saving}
          className="inline-flex items-center gap-1 rounded-full bg-foreground px-4 py-1.5 text-xs font-semibold text-background hover:opacity-90 disabled:opacity-40 dark:bg-accent dark:text-foreground"
        >
          <Save className="h-3.5 w-3.5" />
          {saving ? "Saving…" : "Save"}
        </button>
        <button
          type="button"
          onClick={() => void handleLogout()}
          className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-muted hover:text-foreground"
        >
          <LogOut className="h-3.5 w-3.5" />
          Log out
        </button>
      </div>
      {saveError ? (
        <p className="text-center text-xs text-red-500">{saveError}</p>
      ) : null}
    </div>
  );
}
