import { skills } from "../data/portfolio";

export const name = "skills";
export const description = "Show my technical skills";

export function run() {
  const lines = ["Skills", ""];

  Object.entries(skills).forEach(([category, items]) => {
    lines.push(category);
    items.forEach((item) => lines.push(`  - ${item}`));
    lines.push("");
  });

  return lines;
}
