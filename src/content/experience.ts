/**
 * "Experiência" section, newest first.
 * Values in [square brackets] are placeholders from the design.
 */
export type Job = {
  start: string;
  /** Leave out for the current job ("[Ano] até hoje"). */
  end?: string;
  role: string;
  company: string;
  place: string;
  /** What you did and the impact, in one or two sentences. */
  impact: string;
  stack: string;
};

export const jobs: Job[] = [
  {
    start: "[Ano]",
    role: "[Cargo]",
    company: "[Empresa]",
    place: "[cidade ou remoto]",
    impact: "[O que você fez e qual foi o impacto, em uma ou duas frases.]",
    stack: "[Stack usada]",
  },
  {
    start: "[Ano]",
    end: "[ano]",
    role: "[Cargo]",
    company: "[Empresa]",
    place: "[cidade ou remoto]",
    impact: "[O que você fez e qual foi o impacto, em uma ou duas frases.]",
    stack: "[Stack usada]",
  },
  {
    start: "[Ano]",
    end: "[ano]",
    role: "[Cargo]",
    company: "[Empresa]",
    place: "[cidade ou remoto]",
    impact: "[O que você fez e qual foi o impacto, em uma ou duas frases.]",
    stack: "[Stack usada]",
  },
  {
    start: "[Ano]",
    end: "[ano]",
    role: "[Cargo]",
    company: "[Empresa]",
    place: "[cidade ou remoto]",
    impact: "[O que você fez e qual foi o impacto, em uma ou duas frases.]",
    stack: "[Stack usada]",
  },
];

/** "2024 até hoje" or "2021 a 2024". */
export function jobPeriod(job: Job) {
  return job.end ? `${job.start} a ${job.end}` : `${job.start} até hoje`;
}
