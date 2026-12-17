import type { StaticImageData } from "next/image";

/**
 * "Projects" section. The first project is the featured one (big screenshot, role
 * line); the others go in the grid below it. Values in [square brackets] are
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
  /** Problem and result: one or two sentences (featured), one line (the others). */
  summary: string;
  /** Featured project only: "My role: …". */
  role?: string;
  tags: string[];
  image?: StaticImageData;
  liveUrl: string;
  codeUrl: string;
};

export const projects: [Project, ...Project[]] = [
  {
    name: "Moedinha",
    category: "Personal finance",
    year: "2026",
    summary: "[The problem the project solves and the result, in one or two sentences.]",
    role: "[from layout to deployment]",
    tags: ["Next.js", "Drizzle", "Neon"],
    liveUrl: "[live site URL]",
    codeUrl: "https://github.com/LeoGCarva/porquinho",
  },
  {
    name: "[Project two]",
    category: "[Category]",
    year: "[Year]",
    summary: "[Problem and result, in one line.]",
    tags: ["[React]", "[TypeScript]", "[Next.js]"],
    liveUrl: "[live site URL]",
    codeUrl: "[repository URL]",
  },
  {
    name: "[Project three]",
    category: "[Category]",
    year: "[Year]",
    summary: "[Problem and result, in one line.]",
    tags: ["[React]", "[TypeScript]", "[Next.js]"],
    liveUrl: "[live site URL]",
    codeUrl: "[repository URL]",
  },
  {
    name: "[Project four]",
    category: "[Category]",
    year: "[Year]",
    summary: "[Problem and result, in one line.]",
    tags: ["[React]", "[TypeScript]", "[Next.js]"],
    liveUrl: "[live site URL]",
    codeUrl: "[repository URL]",
  },
];
