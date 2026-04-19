import { ContentProvider } from "@/components/providers/content-provider";
import { LandingPage } from "@/components/landing/LandingPage";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { getContent } from "@/lib/content";
import { contentFingerprint } from "@/lib/content-fingerprint";
import type { AppLocale } from "@/components/providers/content-provider";
import { setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function AdminEditorPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const content = await getContent();
  const fp = contentFingerprint(content);

  return (
    <ContentProvider
      key={fp}
      initialContent={content}
      editable
      displayLocale={locale as AppLocale}
    >
      <AdminLayout>
        <LandingPage />
      </AdminLayout>
    </ContentProvider>
  );
}
