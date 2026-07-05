export const name = "help";
export const description = "List all available commands";

export function run(_args, { commandNames }) {
  return [
    "Available Commands",
    "",
    ...commandNames,
    "",
    "Tip: use Tab to autocomplete, and Up/Down to browse history.",
  ];
}
