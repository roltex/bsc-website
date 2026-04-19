"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import type { AppLocale } from "@/components/providers/content-provider";

export function LanguageSwitcher({ current }: { current: AppLocale }) {
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1 rounded-full border border-border p-0.5">
      {routing.locales.map((loc) => (
        <Link
          key={loc}
          href={pathname}
          locale={loc}
          className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide transition-colors ${
            current === loc
              ? "bg-foreground text-background dark:bg-accent dark:text-foreground"
              : "text-muted hover:text-foreground"
          }`}
        >
          {loc}
        </Link>
      ))}
    </div>
  );
}
