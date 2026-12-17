import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Jost, Newsreader } from "next/font/google";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

/*
 * Fallback fonts: globals.css has them, matched to the site's own text and covering
 * Android and Linux too (CONTEXT.md §4, "Fonts"), so next/font's own is turned off
 * (adjustFontFallback: false). Turbopack (Next 16.4.6) ignores that option and still
 * puts its fallback in the --font-* variables; fontVariables below fixes it.
 */

/**
 * Titles: sections, projects, jobs, posts, the menu (weights 300 and 400).
 * The whole variable font (weights 200–800): next/font only includes the optical size
 * axis (opsz) with the full weight range, and opsz is what gives the large sizes their
 * fine display cut. Not preloaded: it is first needed below the hero, so it doesn't
 * compete with the hero photo; the matched fallbacks in globals.css hold the layout
 * until it arrives.
 */
const newsreaderDisplay = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-newsreader-display",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

/**
 * Only the name in the hero (light 300). A 4 KB cut of Newsreader with just the letters
 * of the name, weight 300 and the opsz axis (scripts/subset-hero-font.py; run it again
 * if the name in site.ts changes). Small enough to arrive with the CSS, so the name is
 * painted in its own font from the first frame instead of swapping later. "block":
 * the name starts invisible anyway (hero entrance), and the matched fallback in
 * globals.css takes over if the file ever takes longer than ~3s.
 * next/font/local names the family after this variable ("newsreaderHero"). Keep it
 * different from "newsreader": family names ignore case, so it would merge with the
 * title font above and the name could be drawn with the big file instead.
 */
const newsreaderHero = localFont({
  src: "../assets/fonts/newsreader-hero.woff2",
  weight: "300",
  style: "normal",
  variable: "--font-newsreader",
  display: "block",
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
  "--font-newsreader-display": primaryFamily(newsreaderDisplay),
  "--font-newsreader": primaryFamily(newsreaderHero),
  "--font-jost": primaryFamily(jost),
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
 * because the site opens on the black, full-screen hero. The menu sets its own
 * dark scheme.
 */
export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${newsreaderDisplay.variable} ${newsreaderHero.variable} ${jost.variable} antialiased`}
      style={fontVariables}
    >
      <body>{children}</body>
    </html>
  );
}
