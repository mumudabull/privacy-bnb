/**
 * File: app/layout.tsx
 * Purpose: Root HTML shell and site metadata. Loads the shared fonts and
 * sets the canonical URL, title, description, and social card for every page.
 */

import type { Metadata } from "next";
import { Source_Sans_3, Space_Mono } from "next/font/google";
import { SOCIAL_CARD } from "@/lib/social-card";
import "./globals.css";

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://bnb.darkswap.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "DarkSwap on BNB",
  description:
    "Read-only swap quotes on BNB testnet. The New L1 design is shield, atomicCall, and reshield. Built at BNB Bangkok.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "DarkSwap on BNB",
    description: "One deep shielded pool instead of fifty shallow ones. Devnet and testnet only.",
    type: "website",
    url: siteUrl,
    images: [SOCIAL_CARD],
  },
  twitter: {
    card: "summary_large_image",
    title: "DarkSwap on BNB",
    description: "One deep shielded pool instead of fifty shallow ones.",
    images: [SOCIAL_CARD],
  },
};

export const viewport = {
  themeColor: "#07060b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
