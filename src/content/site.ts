/**
 * Personal data used across the page.
 * Values in [square brackets] are placeholders from the design: replace them.
 */
export const site = {
  name: "Leonardo Carvalho",
  firstName: "Leonardo",
  lastName: "Carvalho",
  role: "Frontend developer",
  /** Used in the footer: "Leonardo Carvalho, frontend developer". */
  roleLong: "frontend developer",
  description:
    "Portfolio of Leonardo Carvalho, frontend developer: projects, experience, resume and contact.",
  intro:
    "4 years of experience creating fast and accessible interfaces",

  email: "[your@email.com]",
  linkedin: "[https://www.linkedin.com/in/your-username]",
  github: "https://github.com/LeoGCarva",

  /** Hero line under the intro, next to a glowing dot. */
  availability: "Available for remote work",
  /** Contact intro: "I reply within [two business days]." */
  replyTime: "[two business days]",

  /** Put the PDF at public/resume.pdf. */
  cvPdf: "/resume.pdf",
  year: 2026,
} as const;

/** Page sections, in order. `id` is the anchor (#projects…); used by the top bar and the menu. */
export const sections = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

/** True while a value is still a [placeholder] from the design. */
export function isPlaceholder(value: string) {
  return value.startsWith("[");
}

/** mailto: link, or "#" while the email is a placeholder. */
export function emailHref(email: string = site.email) {
  return isPlaceholder(email) ? "#" : `mailto:${email}`;
}
