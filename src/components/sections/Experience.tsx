import { education, jobPeriod, jobs, languages, yearRange } from "@/content/experience";
import { hasCv } from "@/lib/cv";
import { buttonClass, buttonLooks } from "../buttons";
import { CvLink } from "../CvLink";
import { DownloadIcon } from "../icons";
import { Section, SectionIntro, SectionTitle, splitClass, splitMainClass, splitSideClass } from "../Section";

export function Experience() {
  return (
    <Section id="experience" className={splitClass}>
      <div className={`flex flex-col items-start gap-5 ${splitSideClass}`}>
        <SectionTitle id="experience">Experience</SectionTitle>
        {/* 19.04em = 34ch in Hanken Grotesk. */}
        <SectionIntro className="max-w-[19.04em]">
          Where I’ve worked and what I built in each place, most recent first.
        </SectionIntro>
        <div data-reveal className="mt-2">
          <CvLink available={hasCv} className={`${buttonClass} ${buttonLooks.black}`}>
            Download resume <DownloadIcon />
          </CvLink>
        </div>
      </div>

      <div className={splitMainClass}>
        <ol>
          {jobs.map((job, index) => (
            <li key={index} data-reveal className="flex flex-wrap gap-x-10 gap-y-2.5 border-t border-line py-9">
              <p className="flex-[0_0_150px] pt-[7px] text-base leading-[1.5]">{jobPeriod(job)}</p>
              <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-2.5">
                <h3 className="font-display text-[clamp(26px,1.8vw,32px)] leading-[1.2] tracking-[-0.015em]">
                  {job.role} at <span className="whitespace-nowrap">{job.company}</span>
                </h3>
                <p className="max-w-[34.72em] leading-[1.65]">{job.impact}</p>
                <p className="text-base leading-[1.5]">
                  {job.stack}, {job.place}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div data-reveal className="flex flex-wrap gap-x-10 gap-y-7 border-t border-line pt-9 leading-[1.5]">
          <div className="flex flex-[1_1_260px] flex-col gap-1.5">
            <h3 className="text-base leading-[1.5]">Education</h3>
            <p>
              {education.course}, {education.school}, {yearRange(education.start, education.end)}
            </p>
          </div>
          <div className="flex flex-[1_1_260px] flex-col gap-1.5">
            <h3 className="text-base leading-[1.5]">Languages</h3>
            {languages.map((language) => (
              <p key={language.name}>
                {language.name}, {language.level}
              </p>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
