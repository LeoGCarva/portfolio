import { jobPeriod, jobs } from "@/content/experience";
import { Section, SectionAside, textLinkClass } from "../Section";

export function Experience() {
  return (
    <Section
      id="experiencia"
      title="Experiência"
      aside={
        <SectionAside text="Onde trabalhei e o que construí em cada lugar, do mais recente ao primeiro.">
          <a href="#curriculo" className={textLinkClass}>
            Ver currículo completo
          </a>
        </SectionAside>
      }
    >
      <ol className="m-0 list-none border-b border-line p-0">
        {jobs.map((job, index) => {
          const current = index === 0 && !job.end;
          return (
            <li
              key={index}
              className="flex flex-wrap items-baseline gap-x-14 gap-y-3.5 border-t border-line py-11"
            >
              <span className={`flex-[0_0_200px] text-[15px] ${current ? "text-ivory" : "text-muted"}`}>
                {jobPeriod(job)}
              </span>
              <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-2">
                <h3 className="font-display text-[clamp(30px,2.6vw,48px)] leading-[1.1]">{job.role}</h3>
                <span className="text-base text-muted">
                  {job.company}, {job.place}
                </span>
              </div>
              <div className="flex max-w-[60ch] min-w-0 flex-[1_1_420px] flex-col gap-3.5">
                <p className={`leading-[1.65] ${current ? "text-soft" : "text-muted"}`}>{job.impact}</p>
                <span className="text-[15px] text-muted">{job.stack}</span>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
