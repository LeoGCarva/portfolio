export type Job = {
  start: string;
  end?: string;
  role: string;
  company: string;
  place: string;
  impact: string;
  stack: string;
};

export const jobs: Job[] = [
  {
    start: "2023",
    role: "Full-Stack Developer",
    company: "E-Ducar",
    place: "Remote",
    impact: "[What you did and its impact, in one or two sentences.]",
    stack: "TypeScript, React, Node, Vite",
  },
  {
    start: "2022",
    end: "2023",
    role: "Frontend Developer",
    company: "E-Ducar",
    place: "Remote",
    impact: "[What you did and its impact, in one or two sentences.]",
    stack: "[Stack used]",
  },
];

/** "Education", under the jobs. */
export const education = {
  course: "Computer Engineering",
  school: "Universidade Virtual do Estado de São Paulo (UNIVESP)",
  start: "2022",
  end: "2027",
};

/** "Languages", under the jobs. Levels are lowercase: they follow a comma ("English, fluent"). */
export const languages = [
  { name: "English", level: "fluent" },
  { name: "Portuguese", level: "native" },
];

/** "2024 – present" or "2021 – 2024". */
export function jobPeriod(job: Job) {
  return yearRange(job.start, job.end ?? "present");
}

/** "2022 – 2027": an en dash between the years. */
export function yearRange(start: string, end: string) {
  return `${start} – ${end}`;
}
