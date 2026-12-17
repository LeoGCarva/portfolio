import { emailHref, site } from "@/content/site";
import { hasCv } from "@/lib/cv";
import { CvLink } from "../CvLink";
import { ExternalLink } from "../Section";
import { ContactForm } from "./ContactForm";

const linkClass = "underline underline-offset-[6px]";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="t-contact"
      className="gutter-section section-py section-gap flex scroll-mt-[72px] flex-col items-center text-center"
    >
      <h2 id="t-contact" data-reveal="title" className="type-section">
        Contact
      </h2>
      {/* 26.4em = 44ch in Jost. */}
      <p data-reveal className="max-w-[26.4em] leading-[1.65] text-muted">
        Have a project or a job opening? Email me directly or use the form. I reply within {site.replyTime}.
      </p>
      <a
        href={emailHref()}
        data-reveal
        className="font-display text-[clamp(32px,4vw,76px)] leading-[1.1] font-light tracking-[-0.025em] break-words underline decoration-1 underline-offset-[12px]"
      >
        {site.email}
      </a>
      <ul data-reveal className="m-0 flex list-none flex-wrap justify-center gap-x-10 gap-y-3 p-0 text-base font-medium">
        <li>
          <ExternalLink href={site.linkedin} className={linkClass}>
            LinkedIn
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href={site.github} className={linkClass}>
            GitHub
          </ExternalLink>
        </li>
        <li>
          <CvLink available={hasCv} className={linkClass}>
            Resume (PDF)
          </CvLink>
        </li>
      </ul>
      <ContactForm />
    </section>
  );
}
