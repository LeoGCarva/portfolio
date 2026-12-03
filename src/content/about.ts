import type { StaticImageData } from "next/image";

/**
 * "Sobre" section. Values in [square brackets] are placeholders from the design.
 *
 * To add your photo: put it in src/assets/ (e.g. src/assets/leonardo.jpg), then
 *   import photo from "@/assets/leonardo.jpg";
 * and set `photo: photo` below. A 4:5 portrait works best.
 */
export const about: {
  photo: StaticImageData | null;
  photoAlt: string;
  photoCaption: string;
  lead: string;
  paragraphs: [string, string];
} = {
  photo: null,
  photoAlt: "Foto de Leonardo Carvalho",
  photoCaption: "[Legenda da foto]",
  lead: "[Uma frase de apresentação: quem você é e o que te move no front-end.]",
  paragraphs: [
    "[Sua trajetória: como começou, onde está hoje e o tipo de problema que gosta de resolver.]",
    "[Como você trabalha: processo, parceria com design e cuidado com acessibilidade e performance.]",
  ],
};
