import type { StaticImageData } from "next/image";
import campoProfundo from "@/assets/hero/campo-profundo.jpg";
import jatos from "@/assets/hero/jatos.jpg";
import netuno from "@/assets/hero/netuno.jpg";
import ultraDeepField from "@/assets/hero/ultra-deep-field.jpg";

export type Hero = {
  /** Artboard it comes from (1.1–1.4 in the design canvas). */
  id: "jatos" | "campo-profundo" | "netuno" | "ultra-deep-field";
  image: StaticImageData;
  alt: string;
  /** Two lines shown at the bottom right: what it is · instrument / who made it. */
  credit: [string, string];
  /** CSS object-position, to keep the subject in view when the photo is cropped. */
  position: string;
  /** Photo opacity over the black background, as in each artboard. */
  opacity: number;
};

/** One of these is picked at random on every visit (see Hero.tsx). */
export const heroes: Hero[] = [
  {
    id: "jatos",
    image: jatos,
    alt: "The galaxy Hercules A, with pink radio jets streaming from its core, among stars and other galaxies",
    credit: [
      "Galaxy Hercules A · Hubble (visible light) + VLA (radio)",
      "NASA, ESA, S. Baum and C. O’Dea (RIT), R. Perley and W. Cotton (NRAO/AUI/NSF), Hubble Heritage Team (STScI/AURA)",
    ],
    position: "50% 50%",
    opacity: 1,
  },
  {
    id: "campo-profundo",
    image: campoProfundo,
    alt: "A field of galaxies around the quasar J0100+2802, imaged by the James Webb Space Telescope",
    credit: [
      "Field around quasar J0100+2802 · James Webb (NIRCam)",
      "NASA, ESA, CSA, S. Lilly (ETH Zurich), D. Kashino, J. Matthee, C. Eilers, R. Simcoe, R. Bordoloi, R. Mackenzie, A. Pagan (STScI)",
    ],
    position: "50% 50%",
    opacity: 0.85,
  },
  {
    id: "netuno",
    image: netuno,
    alt: "Neptune and its rings, imaged by the James Webb Space Telescope, with a bright star above",
    credit: ["Neptune and its rings · James Webb (NIRCam)", "NASA, ESA, CSA, STScI"],
    position: "50% 30%",
    opacity: 1,
  },
  {
    id: "ultra-deep-field",
    image: ultraDeepField,
    alt: "Hubble Ultra Deep Field: thousands of distant galaxies against a dark background",
    credit: [
      "Hubble Ultra Deep Field · Hubble (ACS/NICMOS)",
      "NASA, ESA, S. Beckwith (STScI) and the HUDF Team",
    ],
    position: "50% 50%",
    opacity: 0.8,
  },
];
