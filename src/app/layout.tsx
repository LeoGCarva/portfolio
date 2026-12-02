import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Jost, Newsreader } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

/** Section titles, project names, post titles. Variable font with optical sizing. */
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bodoni",
  display: "swap",
});

/** Only the name in the hero (light 300). */
const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

/** Interface and body text. */
const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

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
    >
      <body>{children}</body>
    </html>
  );
}
