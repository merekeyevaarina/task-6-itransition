import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Movie Store",
  description: "Random movies and cinematic trailers generated from a seed",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" data-bs-theme="dark" className={googleSans.variable}>
      <body>{children}</body>
    </html>
  );
}
