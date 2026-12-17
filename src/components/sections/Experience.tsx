import { education, jobPeriod, jobs, languages, yearRange } from "@/content/experience";
import { hasCv } from "@/lib/cv";
import { CvLink } from "../CvLink";
import { Section, SectionAside, textLinkClass } from "../Section";

const labelClass = "text-sm font-medium text-muted";

export function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      aside={
        <SectionAside text="Where I’ve worked and what I built in each place, most recent first.">
          <CvLink available={hasCv} className={textLinkClass}>
            Download full resume (PDF)
          </CvLink>
        </SectionAside>
      }
    >
      <ol className="m-0 list-none border-b border-line p-0">
        {jobs.map((job, index) => {
          const current = index === 0 && !job.end;
          return (
            <li
              key={index}
              data-reveal
              className="flex flex-wrap items-baseline gap-x-14 gap-y-3 border-t border-line py-9"
            >
              <span className={`flex-[0_0_180px] text-[15px] ${current ? "text-black" : "text-muted"}`}>
                {jobPeriod(job)}
              </span>
              <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-1.5">
                <h3 className="font-display text-[clamp(28px,2.2vw,40px)] leading-[1.1] tracking-[-0.015em]">
                  {job.role}
                </h3>
                <span className="text-base text-muted">
                  {job.company}, {job.place}
                </span>
              </div>
              <div className="flex max-w-[36em] min-w-0 flex-[1_1_420px] flex-col gap-3">
                <p className={`leading-[1.65] ${current ? "text-soft" : "text-muted"}`}>{job.impact}</p>
                <span className="text-[15px] text-muted">{job.stack}</span>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-wrap gap-x-[clamp(48px,5vw,96px)] gap-y-8">
        <div data-reveal className="flex flex-[1_1_300px] flex-col gap-2.5">
          <h3 className={labelClass}>Education</h3>
          <p className="font-display text-[26px] leading-[1.2]">{education.course}</p>
          <p className="text-base text-muted">
            {education.school}, {yearRange(education.start, education.end)}
          </p>
        </div>
        <div data-reveal className="flex flex-[1_1_300px] flex-col gap-2.5">
          <h3 className={labelClass}>Languages</h3>
          {languages.map((language, index) => (
            <p key={index}>
              {language.name}, {language.level}
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
}
