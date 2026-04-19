"use client";

import { useContent } from "@/components/providers/content-provider";
import { Link } from "@/i18n/navigation";
import { useTheme } from "@/components/providers/theme-provider";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLocale } from "next-intl";
import type { AppLocale } from "@/components/providers/content-provider";

const links = [
  { id: "top", hash: "#top", key: "home" as const },
  { id: "services", hash: "#services", key: "services" as const },
  { id: "solutions", hash: "#solutions", key: "solutions" as const },
  { id: "industries", hash: "#industries", key: "industries" as const },
  { id: "contact", hash: "#contact", key: "contact" as const },
];

export function Navbar() {
  const { content } = useContent();
  const locale = useLocale() as AppLocale;
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-[80] border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold tracking-tight text-foreground"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-foreground text-sm text-background dark:bg-accent dark:text-foreground">
            BSC
          </span>
          <span className="hidden text-sm sm:inline">BSC LLC</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={l.hash}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:bg-accent-soft hover:text-foreground"
            >
              {content.nav[l.key][locale]}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher current={locale} />
          <button
            type="button"
            onClick={toggle}
            className="rounded-full border border-border p-2 text-foreground hover:bg-accent-soft"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            className="rounded-full border border-border p-2 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-border bg-background/95 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {links.map((l) => (
              <a
                key={l.id}
                href={l.hash}
                className="rounded-xl px-3 py-2 text-sm font-medium text-foreground hover:bg-accent-soft"
                onClick={() => setOpen(false)}
              >
                {content.nav[l.key][locale]}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
