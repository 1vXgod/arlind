export const name = "date";
export const description = "Show today's date";

export function run() {
  const today = new Date();
  return [
    today.toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
  ];
}
