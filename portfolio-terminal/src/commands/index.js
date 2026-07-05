import * as help from "./help";
import * as about from "./about";
import * as whoami from "./whoami";
import * as projects from "./projects";
import * as skills from "./skills";
import * as contact from "./contact";
import * as portfolio from "./portfolio";
import * as clear from "./clear";
import * as resume from "./resume";
import * as experience from "./experience";
import * as education from "./education";
import * as socials from "./socials";
import * as date from "./date";
import * as time from "./time";
import * as theme from "./theme";
import { hidden } from "./easterEggs";

// Visible commands, in the order they should appear in `help`.
// Adding a new command is as simple as creating a module with
// `name`, `description`, and `run(args, context)`, then registering
// it here.
const modules = [
  help,
  about,
  whoami,
  projects,
  skills,
  experience,
  education,
  contact,
  socials,
  resume,
  portfolio,
  date,
  time,
  theme,
  clear,
];

export const commandRegistry = modules.reduce((registry, mod) => {
  registry[mod.name] = mod;
  return registry;
}, {});

export const commandNames = modules.map((mod) => mod.name);

export const hiddenCommands = hidden;
