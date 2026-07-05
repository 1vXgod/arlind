import { education } from "../data/portfolio";

export const name = "education";
export const description = "Show my education history";

export function run() {
  const lines = ["Education", ""];

  education.forEach((entry) => {
    lines.push(`${entry.degree}`);
    lines.push(`  ${entry.school} (${entry.period})`);
    lines.push("");
  });

  return lines;
}
