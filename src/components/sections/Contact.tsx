import { emailHref, site } from "@/content/site";
import { ExternalLink, Section, SectionIntro, SectionTitle } from "../Section";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <Section
      id="contact"
      tone="night"
      className="flex flex-wrap items-start gap-x-[clamp(40px,6vw,116px)] gap-y-14"
    >
      <div className="flex min-w-0 flex-[5_1_340px] flex-col items-start gap-[26px]">
        <SectionTitle id="contact">Contact</SectionTitle>
        {/* 20.16em = 36ch in Hanken Grotesk. */}
        <SectionIntro className="max-w-[20.16em]">
          Have a project or a job opening? Email me directly or use the form. I reply within {site.replyTime}.
        </SectionIntro>
        <a
          href={emailHref()}
          data-reveal
          className="inline-flex min-h-11 items-center font-display text-[clamp(24px,1.9vw,34px)] leading-[1.2] tracking-[-0.015em] wrap-anywhere underline decoration-1 underline-offset-8"
        >
          {site.email}
        </a>
        <ul data-reveal className="flex flex-wrap gap-x-7">
          <li>
            <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink>
          </li>
          <li>
            <ExternalLink href={site.github}>GitHub</ExternalLink>
          </li>
        </ul>
      </div>
      <ContactForm />
    </Section>
  );
}
