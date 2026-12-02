/**
 * Personal data used across the page.
 * Values in [square brackets] are placeholders from the design: replace them.
 */
export const site = {
  name: "Leonardo Carvalho",
  firstName: "Leonardo",
  lastName: "Carvalho",
  role: "Frontend developer",
  /** Used in the footer: "Leonardo Carvalho, desenvolvedor front-end". */
  roleLong: "desenvolvedor front-end",
  description:
    "Portfólio de Leonardo Carvalho, desenvolvedor front-end: experiência, projetos, currículo e contato.",

  email: "[seu@email.com]",
  linkedin: "[https://www.linkedin.com/in/seu-usuario]",
  github: "https://github.com/LeoGCarva",

  location: "[Sua cidade]",
  focus: "Desenvolvimento front-end",
  availability: "[Status]",
  /** Shown at the bottom of the open menu. */
  availabilityNote: "[Disponível para novos projetos]",
  replyTime: "[dois dias úteis]",

  /** Put the PDF at public/curriculo.pdf. */
  cvPdf: "/curriculo.pdf",
  year: 2026,
} as const;

/** True while a value is still a [placeholder] from the design. */
export function isPlaceholder(value: string) {
  return value.startsWith("[");
}

/** mailto: link, or "#" while the email is a placeholder. */
export function emailHref(email: string = site.email) {
  return isPlaceholder(email) ? "#" : `mailto:${email}`;
}

/** External link, or "#" while it is a placeholder. */
export function linkHref(url: string) {
  return isPlaceholder(url) ? "#" : url;
}
