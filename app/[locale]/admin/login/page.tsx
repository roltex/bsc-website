"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const locale = useLocale();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const j = (await res.json()) as { error?: string };
        setError(j.error ?? "Login failed");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-20">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-foreground text-lg font-bold text-background dark:bg-accent dark:text-foreground">
          BSC
        </div>
        <h1 className="text-2xl font-bold text-foreground">Live content editor</h1>
        <p className="mt-2 text-sm text-muted">
          {locale === "ka"
            ? "შეიყვანეთ ადმინის პაროლი"
            : locale === "ru"
              ? "Введите пароль администратора"
              : "Enter the admin password"}
        </p>
      </div>
      <Card className="w-full max-w-md">
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <label className="text-sm font-medium text-foreground">
            Password
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none focus:border-accent"
              required
            />
          </label>
          {error ? (
            <p className="text-sm text-red-500" role="alert">
              {error}
            </p>
          ) : null}
          <Button type="submit" disabled={loading} className="w-full justify-center">
            <Lock className="h-4 w-4" />
            {loading ? "…" : "Sign in"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
