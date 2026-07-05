import { projects } from "../data/portfolio";

export const name = "projects";
export const description = "List all projects";

export function run() {
  const lines = ["Projects", ""];

  projects.forEach((project, index) => {
    lines.push(`[${index + 1}] ${project.name}`);
    lines.push(`    Description : ${project.description}`);
    lines.push(`    Tech Stack  : ${project.stack.join(", ")}`);
    lines.push(`    GitHub      : ${project.github}`);
    lines.push(`    Live Demo   : ${project.demo}`);
    lines.push("");
  });

  return lines;
}
