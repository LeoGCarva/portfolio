import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Bodoni_Moda, Jost, Newsreader } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

/*
 * Fallback fonts: globals.css has them, matched to the site's own text and covering
 * Android and Linux too (CONTEXT.md §4, "Fonts"), so next/font's own is turned off
 * (adjustFontFallback: false). Turbopack (Next 16.4.6) ignores that option and still
 * puts its fallback in the --font-* variables; fontVariables below fixes it.
 */

/** Section titles, project names, post titles. Variable font with optical sizing. */
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bodoni",
  display: "swap",
  adjustFontFallback: false,
});

/** Only the name in the hero (light 300). */
const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
  adjustFontFallback: false,
});

/** Interface and body text. */
const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
  adjustFontFallback: false,
});

/** First family of a next/font font, without next/font's fallback: "'Jost'". */
function primaryFamily(font: { style: { fontFamily: string } }) {
  return font.style.fontFamily.split(",")[0].trim();
}

/**
 * Overrides the --font-* variables (set by the className below) with the web font
 * alone, so the stacks in globals.css go straight to the matched fallbacks.
 */
const fontVariables = {
  "--font-bodoni": primaryFamily(bodoni),
  "--font-newsreader": primaryFamily(newsreader),
  "--font-jost": primaryFamily(jost),
} as CSSProperties;

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.description,
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${bodoni.variable} ${newsreader.variable} ${jost.variable} antialiased`}
      style={fontVariables}
    >
      <body>{children}</body>
    </html>
  );
}
