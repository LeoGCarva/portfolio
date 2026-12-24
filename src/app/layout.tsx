import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Hanken_Grotesk, Prata } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

/*
 * Fallback fonts: globals.css has them, matched to the site's own text and covering
 * Android and Linux too (CONTEXT.md §4, "Fonts"), so next/font's own is turned off
 * (adjustFontFallback: false). Turbopack (Next 16.4.6) ignores that option and still
 * puts its fallback in the --font-* variables; fontVariables below fixes it.
 */

/** The hero name and every title. One weight, 19 KB: preloaded, so the name is painted in it. */
const prata = Prata({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-prata",
  display: "swap",
  adjustFontFallback: false,
});

/** Interface and body text (weights 400, 500 and 600, from the variable font). */
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
  adjustFontFallback: false,
});

/** First family of a next/font font, without next/font's fallback: "'Prata'". */
function primaryFamily(font: { style: { fontFamily: string } }) {
  return font.style.fontFamily.split(",")[0].trim();
}

/**
 * Overrides the --font-* variables (set by the className below) with the web font
 * alone, so the stacks in globals.css go straight to the matched fallbacks.
 */
const fontVariables = {
  "--font-prata": primaryFamily(prata),
  "--font-hanken": primaryFamily(hanken),
} as CSSProperties;

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.description,
    locale: "en_US",
    type: "website",
  },
};

/**
 * The page is white (light form controls and scrollbar); the browser bar stays black
 * because the site opens on the hero's night sky. Contact sets its own dark scheme.
 */
export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${prata.variable} ${hanken.variable} antialiased`}
      style={fontVariables}
    >
      <body>{children}</body>
    </html>
  );
}
