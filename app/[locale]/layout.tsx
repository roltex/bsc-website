import { NextIntlClientProvider } from "next-intl";
import { getContent } from "@/lib/content";
import { setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { LocaleHtml } from "@/components/landing/LocaleHtml";
import type { ReactNode } from "react";
import type { Metadata } from "next";

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

/** Read fresh `data/content.json` on each request (public site + metadata). */
export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const content = await getContent();
  const l = locale as "ka" | "en" | "ru";
  return {
    title: content.meta.siteName[l],
    description: content.meta.siteDescription[l],
    openGraph: {
      title: content.meta.siteName[l],
      description: content.meta.siteDescription[l],
      locale: l === "ka" ? "ka_GE" : l === "ru" ? "ru_RU" : "en_US",
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <NextIntlClientProvider locale={locale} messages={{}}>
      <ThemeProvider>
        <LocaleHtml locale={locale} />
        {children}
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}
