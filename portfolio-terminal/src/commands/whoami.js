import { whoami } from "../data/portfolio";

export const name = "whoami";
export const description = "Who am I";

export function run() {
  return [...whoami];
}
