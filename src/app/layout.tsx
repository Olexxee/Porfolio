import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://porfolio-ochre-iota.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Olexxee — Backend-focused Software Engineer", template: "%s — Olexxee" },
  description: "Selected software projects, backend engineering, system design, and implementation evidence.",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Olexxee — Backend-focused Software Engineer",
    description: "Selected software projects, backend engineering, system design, and implementation evidence.",
    siteName: "Olexxee"
  },
  twitter: {
    card: "summary_large_image",
    title: "Olexxee — Backend-focused Software Engineer",
    description: "Selected software projects, backend engineering, system design, and implementation evidence."
  }
};

export const viewport: Viewport = { themeColor: "#F6F7F9", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={geist.variable + " " + geistMono.variable}>
        <div className="site-frame">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
