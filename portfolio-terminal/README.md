# Terminal Portfolio

A portfolio website that looks and behaves like a terminal / SSH session,
built with React + Vite.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

To build for production:

```bash
npm run build
npm run preview
```

## Editing your content

Almost everything you'll want to change lives in **one file**:

```
src/data/portfolio.js
```

Edit your name-free bio, projects, skills, experience, education, contact
info, socials, and resume link there. No other file needs to change for
normal content updates.

To make the `resume` command's link work, drop your PDF at:

```
public/resume.pdf
```

## Adding a new command

1. Create a new file in `src/commands/`, e.g. `src/commands/blog.js`:

   ```js
   export const name = "blog";
   export const description = "Read my latest posts";

   export function run(args, context) {
     return ["My blog: https://example.com"];
   }
   ```

2. Register it in `src/commands/index.js` by importing it and adding it
   to the `modules` array. It will automatically show up in `help` and
   Tab-autocomplete.

Commands that need to affect the terminal itself (clearing the screen,
changing the theme) can use the `context` object passed as the second
argument — see `src/commands/clear.js` and `src/commands/theme.js` for
examples.

## Hidden commands

A few easter eggs are not listed in `help`, but still work if typed:
`matrix`, `sudo`, `coffee`, `hack`, `hello`. See `src/commands/easterEggs.js`.

## Keyboard shortcuts

- `Enter` — run command
- `↑` / `↓` — browse command history
- `Tab` — autocomplete
- `Ctrl+L` — clear the screen

## Adding more themes

`theme` currently only supports `theme green`. To add another, extend the
`THEMES` map in `src/commands/theme.js` with new CSS variable values —
no other file needs to change.
