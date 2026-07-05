import { forwardRef, useState } from "react";
import Cursor from "./Cursor";
import { PROMPT } from "./CommandOutput";
import { commandNames } from "../commands";

/**
 * The always-visible input line at the bottom of the terminal.
 * A real <input> handles typing (for accessibility + mobile keyboards),
 * but we render our own text + blinking cursor on top of it so the
 * whole thing still looks like a terminal caret rather than a form field.
 */
const TerminalInput = forwardRef(function TerminalInput(
  { onSubmit, history },
  ref
) {
  const [value, setValue] = useState("");

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onSubmit(value);
      setValue("");
      history.reset();
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setValue(history.previous(value));
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setValue(history.next(value));
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      const trimmed = value.trim().toLowerCase();
      if (!trimmed) return;

      const matches = commandNames.filter((name) => name.startsWith(trimmed));
      if (matches.length === 1) {
        setValue(matches[0]);
      } else if (matches.length > 1) {
        // Complete as far as the shared prefix goes, like a real shell.
        let prefix = matches[0];
        matches.forEach((m) => {
          while (!m.startsWith(prefix)) {
            prefix = prefix.slice(0, -1);
          }
        });
        setValue(prefix);
      }
    }
  };

  return (
    <div className="prompt-row">
      <span className="prompt-label">{PROMPT}</span>
      <div className="prompt-input-wrap">
        <input
          ref={ref}
          className="prompt-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          spellCheck="false"
          aria-label="terminal command input"
        />
        <span
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none",
            whiteSpace: "pre",
          }}
        >
          <span style={{ visibility: "hidden" }}>{value}</span>
          <Cursor />
        </span>
      </div>
    </div>
  );
});

export default TerminalInput;
