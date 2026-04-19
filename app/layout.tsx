import type { Metadata } from "next";
import { Inter, Noto_Sans_Georgian } from "next/font/google";
import "./globals.css";
import type { ReactNode } from "react";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const notoGeorgian = Noto_Sans_Georgian({
  subsets: ["georgian"],
  variable: "--font-noto-geo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BSC LLC",
  description: "Business Software Consulting — ERP, Exact, Microsoft Dynamics",
};

type Props = {
  children: ReactNode;
};

export default function RootLayout({ children }: Props) {
  return (
    <html lang="ka" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${notoGeorgian.variable} min-h-screen font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
