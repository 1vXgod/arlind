import { contact } from "../data/portfolio";

export const name = "contact";
export const description = "Show my contact info";

export function run() {
  return [
    "Contact",
    "",
    `Email    : ${contact.email}`,
    `GitHub   : ${contact.github}`,
    `LinkedIn : ${contact.linkedin}`,
    `Discord  : ${contact.discord}`,
    `Location : ${contact.location}`,
  ];
}
