import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import { DEFAULT_SETTINGS } from "@/config/settings";
import { loadUiLocales } from "@/lib/locales/loadLocales";

const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin"],
  adjustFontFallback: false,
});

export function generateMetadata(): Metadata {
  const { appName, appDescription } = loadUiLocales()[DEFAULT_SETTINGS.locale];
  return { title: appName, description: appDescription };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={DEFAULT_SETTINGS.locale} data-bs-theme="dark" className={googleSans.variable}>
      <body>{children}</body>
    </html>
  );
}
