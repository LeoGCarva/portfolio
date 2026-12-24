import type { StaticImageData } from "next/image";

/**
 * "Projects" section: one card each, in this order. Values in [square brackets] are
 * placeholders from the design.
 *
 * - image: a 16:10 screenshot. Put it in src/assets/projects/ and import it here.
 * - liveUrl / codeUrl: "View live" and "Code on GitHub". While a value is still a
 *   [placeholder], its link points to "#".
 */
export type Project = {
  name: string;
  category: string;
  year: string;
  tags: string[];
  image?: StaticImageData;
  liveUrl: string;
  codeUrl: string;
};

export const projects: Project[] = [
  {
    name: "Moedinha",
    category: "Personal finance",
    year: "2026",
    tags: ["Next.js", "Drizzle", "Neon"],
    liveUrl: "[live site URL]",
    codeUrl: "https://github.com/LeoGCarva/porquinho",
  },
  {
    name: "[Project two]",
    category: "[Category]",
    year: "[Year]",
    tags: ["[React]", "[TypeScript]", "[Next.js]"],
    liveUrl: "[live site URL]",
    codeUrl: "[repository URL]",
  },
  {
    name: "[Project three]",
    category: "[Category]",
    year: "[Year]",
    tags: ["[React]", "[TypeScript]", "[Next.js]"],
    liveUrl: "[live site URL]",
    codeUrl: "[repository URL]",
  },
  {
    name: "[Project four]",
    category: "[Category]",
    year: "[Year]",
    tags: ["[React]", "[TypeScript]", "[Next.js]"],
    liveUrl: "[live site URL]",
    codeUrl: "[repository URL]",
  },
];
