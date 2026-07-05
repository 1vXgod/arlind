import { portfolioSummary } from "../data/portfolio";

export const name = "portfolio";
export const description = "Show a quick portfolio summary";

export function run() {
  return [
    "Portfolio Summary",
    "",
    `Projects Completed : ${portfolioSummary.projectsCompleted}`,
    `Years of Experience: ${portfolioSummary.yearsOfExperience}`,
    `Technologies       : ${portfolioSummary.technologies}`,
    `Current Status     : ${portfolioSummary.currentStatus}`,
  ];
}
