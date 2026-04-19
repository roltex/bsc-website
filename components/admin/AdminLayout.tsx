"use client";

import { AdminStructurePanel } from "@/components/admin/AdminStructurePanel";
import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";

export function AdminLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="relative min-h-screen">
      {mobileOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-[124] bg-black/40 lg:hidden"
          aria-label="Close panel"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}

      <aside
        className={`fixed left-0 top-0 z-[125] h-screen w-[min(100vw,380px)] overflow-y-auto border-r border-border bg-card/98 shadow-sm backdrop-blur-md transition-transform duration-200 ease-out lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border p-3 lg:hidden">
          <span className="text-sm font-bold">Editor tools</span>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-full p-2 hover:bg-accent-soft"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <AdminStructurePanel />
      </aside>

      <div className="min-h-screen min-w-0 lg:ml-[380px]">{children}</div>

      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed bottom-6 left-4 z-[123] flex h-12 items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold shadow-lg lg:hidden"
        aria-label="Open editor tools"
      >
        <Menu className="h-5 w-5" />
        Editor
      </button>
    </div>
  );
}
