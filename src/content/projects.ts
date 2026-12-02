import type { StaticImageData } from "next/image";

/**
 * "Projetos" carousel, in display order.
 * Values in [square brackets] are placeholders from the design.
 *
 * - image: a 16:10 screenshot. Put it in src/assets/projects/ and import it here.
 * - href: where the selected card goes when clicked (live site or repository).
 */
export type Project = {
  name: string;
  category: string;
  stack: string;
  year: string;
  image?: StaticImageData;
  href?: string;
};

export const projects: Project[] = [
  {
    name: "Moedinha",
    category: "Finanças pessoais",
    stack: "Next.js, Drizzle e Neon",
    year: "2026",
  },
  { name: "[Projeto dois]", category: "[Categoria]", stack: "[stack]", year: "[ano]" },
  { name: "[Projeto três]", category: "[Categoria]", stack: "[stack]", year: "[ano]" },
  { name: "[Projeto quatro]", category: "[Categoria]", stack: "[stack]", year: "[ano]" },
  { name: "[Projeto cinco]", category: "[Categoria]", stack: "[stack]", year: "[ano]" },
  { name: "[Projeto seis]", category: "[Categoria]", stack: "[stack]", year: "[ano]" },
];
