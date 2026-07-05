export const name = "clear";
export const description = "Clear the terminal screen";

export function run(_args, { clearScreen }) {
  clearScreen();
  return []; // no output — the screen itself is wiped
}
