import type { StaticImageData } from "next/image";

export const about: {
  photo: StaticImageData | null;
  photoAlt: string;
  photoCaption: string;
  lead: string;
  paragraphs: [string, string];
  stack: { group: string; items: string[] }[];
} = {
  photo: null,
  photoAlt: "Photo of Leonardo Carvalho",
  photoCaption: "[Photo caption]",
  lead: "Hi, I’m Leonardo Carvalho, a frontend developer who likes turning ideas into things you can click, scroll and feel.",
  paragraphs: [
    "[Your path: how you started, where you are today and the kind of problems you like to solve.]",
    "[How you work: your process, working with designers, and care for accessibility and performance.]",
  ],
  stack: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "Node.js", "HTML / CSS"] },
    { group: "Frameworks and libraries", items: ["React", "Next.js", "Tailwind CSS"] },
    { group: "Testing and tools", items: ["Jest", "Testing Library", "Git", "Figma"] },
  ],
};
