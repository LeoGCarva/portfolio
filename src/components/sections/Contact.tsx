import { emailHref, linkHref, site } from "@/content/site";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const links = [
    { label: "LinkedIn", href: linkHref(site.linkedin) },
    { label: "GitHub", href: linkHref(site.github) },
  ];

  return (
    <section
      id="contato"
      aria-labelledby="t-contato"
      className="gutter-x section-pt flex scroll-mt-[120px] flex-col items-center gap-[clamp(40px,3.6vw,64px)] text-center"
    >
      <h2 id="t-contato" className="type-section">
        Contato
      </h2>
      <p className="max-w-[40ch] leading-[1.65] text-muted">
        Tem um projeto ou uma vaga? Escreva direto ou use o formulário. Respondo em até {site.replyTime}.
      </p>
      <a
        href={emailHref()}
        className="font-display text-[clamp(32px,4.4vw,84px)] leading-[1.1] tracking-[-0.01em] break-words underline decoration-1 underline-offset-[14px]"
      >
        {site.email}
      </a>
      <ul className="m-0 flex list-none flex-wrap justify-center gap-x-10 gap-y-3 p-0 text-base">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              {...(link.href !== "#" && { target: "_blank", rel: "noopener" })}
              className="underline underline-offset-[6px]"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <ContactForm />
    </section>
  );
}
