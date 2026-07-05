export const name = "time";
export const description = "Show the current time";

export function run() {
  const now = new Date();
  return [now.toLocaleTimeString()];
}
