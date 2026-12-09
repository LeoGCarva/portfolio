import { existsSync } from "node:fs";
import { join } from "node:path";
import { resume } from "@/content/resume";
import { site } from "@/content/site";
import { primaryButtonClass, Section, SectionAside } from "../Section";

const labelClass = "text-sm font-medium text-muted";

/** Checked when the page is prerendered: the button only links to a PDF that exists. */
const hasPdf = existsSync(join(process.cwd(), "public", site.cvPdf));

export function Resume() {
  const { education } = resume;

  return (
    <Section
      id="curriculo"
      title="Currículo"
      aside={
        <SectionAside text="Resumo, formação, idiomas e ferramentas. A versão completa, com toda a experiência, está no PDF.">
          {hasPdf ? (
            <a href={site.cvPdf} download className={primaryButtonClass}>
              Baixar currículo em PDF
            </a>
          ) : (
            <span aria-disabled="true" className={`${primaryButtonClass} cursor-default opacity-60 hover:bg-ivory`}>
              Baixar currículo em PDF <span className="sr-only">(em breve)</span>
            </span>
          )}
        </SectionAside>
      }
    >
      <div className="flex flex-wrap gap-x-14 gap-y-4 border-y border-line py-11">
        <h3 className={`flex-[0_0_200px] ${labelClass}`}>Resumo</h3>
        <p className="max-w-[21.06em] min-w-0 flex-[1_1_480px] font-display text-[clamp(28px,2.4vw,44px)] leading-[1.2]">
          {resume.summary}
        </p>
      </div>

      <div className="flex flex-wrap gap-x-[clamp(48px,5vw,96px)] gap-y-12">
        <div className="flex flex-[1_1_260px] flex-col gap-3.5">
          <h3 className={labelClass}>Formação</h3>
          <p className="font-display text-[28px] leading-[1.2]">{education.course}</p>
          <p className="text-base text-muted">
            {education.school}, {education.start} a {education.end}
          </p>
        </div>

        <div className="flex flex-[1_1_260px] flex-col gap-3.5">
          <h3 className={labelClass}>Idiomas</h3>
          {resume.languages.map((language, index) => (
            <p key={index}>
              {language.name}, {language.level}
            </p>
          ))}
        </div>

        <div className="flex flex-[2_1_420px] flex-col gap-3.5">
          <h3 className={labelClass}>Ferramentas</h3>
          <ul className="m-0 flex list-none flex-wrap gap-x-8 gap-y-2.5 p-0">
            {resume.tools.map((tool, index) => (
              <li key={index}>{tool}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
