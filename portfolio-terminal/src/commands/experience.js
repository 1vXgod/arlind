import { experience } from "../data/portfolio";

export const name = "experience";
export const description = "Show my work experience";

export function run() {
  const lines = ["Experience", ""];

  experience.forEach((job) => {
    lines.push(`${job.role} — ${job.company} (${job.period})`);
    job.details.forEach((detail) => lines.push(`  - ${detail}`));
    lines.push("");
  });

  return lines;
}
