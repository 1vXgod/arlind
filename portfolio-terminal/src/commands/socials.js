import { socials } from "../data/portfolio";

export const name = "socials";
export const description = "List my social links";

export function run() {
  return [
    "Socials",
    "",
    ...socials.map((social) => `${social.label.padEnd(12, " ")}: ${social.url}`),
  ];
}
