import { resume } from "../data/portfolio";

export const name = "resume";
export const description = "Download my resume";

export function run() {
  return [
    "Resume",
    "",
    `Download: ${resume.url}`,
    "",
    "(Drop your PDF at /public/resume.pdf to make this link work.)",
  ];
}
