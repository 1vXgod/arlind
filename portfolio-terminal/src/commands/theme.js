// Only "green" is supported today, but new themes can be added here
// without touching any other file — just extend this map and the
// corresponding CSS variables in src/index.css.
const THEMES = {
  green: {
    "--terminal-fg": "#00FF66",
    "--terminal-glow": "rgba(0, 255, 102, 0.55)",
  },
  red: {
    "--terminal-fg": "#FF0000",
    "--terminal-glow": "rgba(255, 0, 0, 0.55)",
  },
  blue: {
    "--terminal-fg": "#00BFFF",
    "--terminal-glow": "rgba(0, 191, 255, 0.55)",
  },
  purple: {
    "--terminal-fg": "#800080",
    "--terminal-glow": "rgba(128, 0, 128, 0.55)",
  },
  yellow: {
    "--terminal-fg": "#FFFF00",
    "--terminal-glow": "rgba(255, 255, 0, 0.55)",
  },
  cyan: {
    "--terminal-fg": "#00FFFF",
    "--terminal-glow": "rgba(0, 255, 255, 0.55)",
  },
  orange: {
    "--terminal-fg": "#FFA500",
    "--terminal-glow": "rgba(255, 165, 0, 0.55)",
  },
};

export const name = "theme";
export const description = "Change the terminal theme (e.g. theme green)";

export function run(args, { setTheme }) {
  const requested = args[0];

  if (!requested) {
    return [
      `Current theme available: ${Object.keys(THEMES).join(", ")}`,
      "Usage: theme <name>",
    ];
  }

  const theme = THEMES[requested];
  if (!theme) {
    return [
      `Unknown theme "${requested}".`,
      `Available themes: ${Object.keys(THEMES).join(", ")}`,
    ];
  }

  setTheme(theme);
  return [`Theme set to "${requested}".`];
}
